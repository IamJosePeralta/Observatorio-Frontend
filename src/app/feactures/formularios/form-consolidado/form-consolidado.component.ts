import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IActividades } from '../../../core/models/Consolidado.model';
import { IFuente } from '../../../core/models/Fuente.model';
import { DelitoConsolidadoService } from '../../../core/services/delito-consolidado.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { FuenteService } from '../../../core/services/fuente.service';

@Component({
  selector: 'app-form-consolidado',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './form-consolidado.component.html',
  styleUrl: './form-consolidado.component.css'
})
export class FormConsolidadoComponent implements OnInit {
  actividades: IActividades[] = [];
  fuentes: IFuente[] = [];
  selectedIndicadores: string[] = [];
  formConsolidado!: FormGroup;
  anioActual!: number;
  anioAnterior!: number;

  constructor(
    private consolidadoService: DelitoConsolidadoService,
    private toastService: NotificacionService,
    private fb: FormBuilder,
    private fuenteService: FuenteService,
  ) { }

  ngOnInit(): void {
    this.loadFuentes();
    this.anioActual = new Date().getFullYear();
    this.anioAnterior = this.anioActual - 1;

    this.formConsolidado = this.fb.group({
      fuente: ['', Validators.required],
      actividad: ['', Validators.required],
      fechaFin: [new Date().toISOString().split('T')[0], Validators.required]
    });

    this.formConsolidado.get('fechaFin')?.valueChanges.subscribe((nuevaFecha) => {
      if (nuevaFecha && this.formConsolidado.get('actividad')?.value) {
        this.cargarDatosAnioAnterior();
      }
    });

    this.consolidadoService.getIndicadores().subscribe({
      next: (response) => {
        this.actividades = response.data;
      },
      error: (error) => {
        this.toastService.show('error', 'Error cargando actividades', error);
      }
    });
  }

  onActividadChange(event: Event): void {
    const actividad = (event.target as HTMLSelectElement).value;
    this.selectedIndicadores = [];

    // limpiar controles previos
    Object.keys(this.formConsolidado.controls).forEach(key => {
      if (!['actividad', 'fechaFin', 'fuente'].includes(key)) {
        this.formConsolidado.removeControl(key);
      }
    });

    const actividadObj = this.actividades.find(a => a.actividad === actividad);
    if (actividadObj) {
      this.selectedIndicadores = actividadObj.indicadores;
      const anioAnterior = this.anioActual - 1;

      this.selectedIndicadores.forEach(indicador => {
        this.formConsolidado.addControl(
          `${indicador}_${anioAnterior}_total`,
          new FormControl({value: '', disabled: true}, [Validators.required, Validators.min(0)])
        );

        this.formConsolidado.addControl(
          `${indicador}_${anioAnterior}_parcial`,
          new FormControl({value: '', disabled: true}, [Validators.required, Validators.min(0)])
        );

        this.formConsolidado.addControl(
          `${indicador}_${this.anioActual}`,
          new FormControl('', [Validators.required, Validators.min(0)])
        );
      });

      //cargamos datos 
      this.cargarDatosAnioAnterior();
    }
  }

  cargarDatosAnioAnterior(): void {
    const anioAnterior = this.anioActual - 1;

    //total año anterior
    this.consolidadoService.getalltotalanioanterior(anioAnterior.toString()).subscribe({
      next: (res) => {
        if (res.succeeded) {
          res.data.forEach((item: any) => {
            const ctrl = this.formConsolidado.get(`${item.delito}_${anioAnterior}_total`);
            if (ctrl) ctrl.setValue(item.total);
          });
        }
      }
    });

    // cargar paciales
    const fechaFinForm = this.formConsolidado.get('fechaFin')?.value;
    if (fechaFinForm) {
      const fechaFin = new Date(fechaFinForm);
      const fechaFinAnterior = new Date(fechaFin);
      fechaFinAnterior.setFullYear(anioAnterior);
      const fechaInicio = `01/01/${anioAnterior}`;
      const fechaFinal = this.formatFecha(fechaFinAnterior);

      this.consolidadoService.getPartialAnioAnterior(fechaInicio, fechaFinal).subscribe({
        next: (res) => {
          if (res.succeeded) {
            res.data.forEach((item: any) => {
              const ctrl = this.formConsolidado.get(`${item.delito}_${anioAnterior}_parcial`);
              if (ctrl) ctrl.setValue(item.total);
            });
          }
        }
      });
    }
  }

  // formatear fecha para evitar datos de mas del backend
  private formatFecha(date: Date): string {
    const mes = (date.getMonth() + 1).toString().padStart(2, '0');
    const dia = date.getDate().toString().padStart(2, '0');
    return `${mes}/${dia}/${date.getFullYear()}`;
  }


  loadFuentes(): void {
    this.fuenteService.getAll().subscribe({
      next: (response) => {
        this.fuentes = response.data;
      },
      error: (error) => {
        this.toastService.show('error', 'Error cargando fuentes', error);
      }
    });
  }

  guardar(): void {
    if (this.formConsolidado.valid) {
      const raw = this.formConsolidado.getRawValue();
      const anioAnterior = this.anioActual - 1;
      // armar payload dinámico
      const subIndicadores = this.selectedIndicadores.map(ind => ({
        nombre: ind,
        valoresPorAnio: {
          [anioAnterior]: raw[`${ind}_${anioAnterior}_total`] || 0,
          [`${anioAnterior}_parcial`]: raw[`${ind}_${anioAnterior}_parcial`] || 0,
          [this.anioActual]: raw[`${ind}_${this.anioActual}`]
        }
      }));

      const payload = {
        nombre: raw.actividad,
        subIndicadores,
        periodoInicio: `${this.anioActual}-01-01`,
        periodoFin: raw.fechaFin,
        fuente: raw.fuente
      };
      console.log(payload);
      this.consolidadoService.createDelitoConsolidado(payload).subscribe({
        next: (response) => {
          if (response.succeeded) {
            this.toastService.show('success', 'Éxito', 'Consolidado guardado exitosamente.');
            this.limpiar();
          } else {
            this.toastService.show('error', 'Error al guardar el consolidado', response.message);
          }
        },
        error: (error) => {
          this.toastService.show('error', 'Error al guardar el consolidado', error);
        }
      });
    } else {
      this.toastService.show('error', 'Formulario inválido', 'Por favor complete los campos obligatorios.');
    }
  }

  limpiar(): void {
    this.formConsolidado.reset();
    this.selectedIndicadores = [];
  }

}
