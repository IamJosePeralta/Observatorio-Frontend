import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IDelito, ITipologia } from '../../../core/models/Tipologia.model';
import { IFuente } from '../../../core/models/Fuente.model';
import { IBarrio, IComuna } from '../../../core/models/Comuna.model';
import { FuenteService } from '../../../core/services/fuente.service';
import { TipoDelitoService } from '../../../core/services/tipo-delito.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { UbicacionService } from '../../../core/services/ubicacion.service';
import { DelitoEspecificoService } from '../../../core/services/delito-especifico.service';
import { ValidacionService } from '../../../shared/services/validacion.service';
import { VariablesDelitoService } from '../../../core/services/variables-delito.service';

@Component({
  selector: 'app-form-especificos',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './form-especificos.component.html',
  styleUrl: './form-especificos.component.css'
})
export class FormEspecificosComponent implements OnInit{
  delitoForm!: FormGroup;
  tipologias: ITipologia[] = [];
  delitos: IDelito[] = [];
  fuentes: IFuente[] = [];
  comunas: IComuna[] = [];
  barrios: IBarrio[] = [];
  variablesAdicionales: any[] = []; 
  valoresAdicionales: { [key: string]: any } = {}; 

  constructor(
    private fb: FormBuilder,
    private fuenteService: FuenteService,
    private tipoDelitoService: TipoDelitoService,
    private toastService: NotificacionService,
    private comunaService: UbicacionService,
    private delitoEspecificoService: DelitoEspecificoService,
    private validacionService: ValidacionService,
    private variablesService: VariablesDelitoService
  ) {}

  ngOnInit(): void {
    this.loadFuentes();
    this.loadTipologias();
    this.loadComunas();

    this.delitoForm = this.fb.group({
      fecha: ['', Validators.required],
      rangoHorario: [''],
      victimas: this.fb.array([]),
      tipoDelito: ['', Validators.required],
      delito: ['', Validators.required],
      fuente: ['', Validators.required],
      comuna: ['', Validators.required],
      barrio: ['', Validators.required],
      latitud: [0, [Validators.required, Validators.pattern('^-?\\d*(\\.\\d+)?$')]],
      longitud: [0, [Validators.required, Validators.pattern('^-?\\d*(\\.\\d+)?$')]],
      modalidad: ['', Validators.required],             
      posiblesCulpables: ['', Validators.required],     
      tipoArma: ['', Validators.required],
      medioTransporte:['', Validators.required],            
      esclarecido: ['', Validators.required],
      });
  }

  // Getter para víctimas
  get victimas(): FormArray {
    return this.delitoForm.get('victimas') as FormArray;
  }

  addVictima() {
    this.victimas.push(this.fb.group({
      nombre: ['',Validators.required],
      cedula: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      etapaVida: ['', Validators.required],
      genero: ['', Validators.required],
      edad: [0, [Validators.required, Validators.min(0)]],
      anotaciones: ['',[Validators.required]]
    }));
  }
  //manejo de errores dinamico
  getError(control: string) {
    return this.validacionService.getErrorMessage(control, this.delitoForm);
  }

  showError(control: string) {
    return this.validacionService.shouldShowError(control, this.delitoForm);
  }

  removeVictima(index: number) {
    const confirmDelete = confirm('¿Está seguro de eliminar esta víctima?');
    if (confirmDelete) {
      this.victimas.removeAt(index);
      this.toastService.show('success', 'Eliminación: ', 'Víctima eliminada correctamente');
    } else {
      this.toastService.show('info', 'Eliminación: ', 'Cancelada');
    }
  }

  // Cargar catálogos
  loadFuentes(): void {
    this.fuenteService.getAll().subscribe({
      next: (response) => (this.fuentes = response.data),
      error: (error) => this.toastService.show('error', 'Error cargando fuentes', error)
    });
  }

  loadTipologias(): void {
    this.tipoDelitoService.getTipologias().subscribe({
      next: (response) => {
        if (response.succeeded) this.tipologias = response.data;
      },
      error: (error) => this.toastService.show('error', 'Error cargando tipologías', error)
    });
  }

  loadComunas(): void {
    this.comunaService.getall().subscribe({
      next: (response) => (this.comunas = response.data),
      error: (error) => this.toastService.show('error', 'Error cargando comunas', error)
    });
  }

  // Eventos
  onTipologiaChange(event: Event): void {
    const tipologia = (event.target as HTMLSelectElement).value;
    const encontrada = this.tipologias.find(t => t.tipologia === tipologia);
    this.delitos = encontrada ? encontrada.delitos : [];
    this.delitoForm.patchValue({ tipoDelito: tipologia, delito: '' });
  }

  onDelitoChange(event: Event): void {
    const delitoSeleccionado = (event.target as HTMLSelectElement).value;
  
    if (!delitoSeleccionado) {
      this.variablesAdicionales = [];
      this.valoresAdicionales = {};
      return;
    }
  
    this.variablesService.getVariablesByCrime(delitoSeleccionado).subscribe({
      next: (response) => {
        this.variablesAdicionales = response.data || response;
        this.valoresAdicionales = {}; 
      },
      error: (error) => {
        this.toastService.show('error', 'Error al cargar variables adicionales', error);
      }
    });
  }

  onComunaChange(event: Event): void {
    const comuna = (event.target as HTMLSelectElement).value;
    const encontrada = this.comunas.find(c => c.nombre === comuna);
    this.barrios = encontrada ? encontrada.barrios : [];
    this.delitoForm.patchValue({ comuna, barrio: '' });
  }

  // Guardar
  onSubmit() {
  if (this.delitoForm.valid) {
    const formValue = this.delitoForm.value;

    const payload = {
      fecha: formValue.fecha,
      rangoHorario: formValue.rangoHorario,
      victimas: formValue.victimas.map((v: any) => ({
        identificacion: v.cedula,
        nombre: v.nombre,
        genero: v.genero,
        edad: v.edad,
        anotaciones: v.anotaciones,
        etapaVida: v.etapaVida
      })),
      tipoDelito: formValue.tipoDelito,
      delito: formValue.delito,
      fuente: formValue.fuente,
      comuna: formValue.comuna,
      barrio: formValue.barrio,
      latitud: formValue.latitud,
      longitud: formValue.longitud,
      tipoArma: formValue.tipoArma,
      medioTransporte: formValue.medioTransporte,
      modalidad: formValue.modalidad,
      posiblesCulpables: formValue.posiblesCulpables,
      esclarecido:formValue.esclarecido,
      camposAdicionales: this.valoresAdicionales
    };
    this.delitoEspecificoService.postRegister(payload).subscribe({
      next: (response) => {
        if (response.succeeded) {
          this.toastService.show('success', 'Éxito', 'Delito registrado correctamente');
          this.delitoForm.reset();
          while (this.victimas.length) {
            this.victimas.removeAt(0);
          }
        } else {
          this.toastService.show('error', 'Error', 'No se pudo registrar el delito');
        }
      },
      error: (error) => {
        const mensaje = error?.error?.message || 'Error desconocido del servidor';
        this.toastService.show('error', 'Error al registrar delito:', mensaje);
      }
    });
  }
}

}
