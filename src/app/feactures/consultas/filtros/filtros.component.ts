import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IDelito, ITipologia } from '../../../core/models/Tipologia.model';
import { IFuente } from '../../../core/models/Fuente.model';
import { IBarrio, IComuna } from '../../../core/models/Comuna.model';
import { FuenteService } from '../../../core/services/fuente.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { TipoDelitoService } from '../../../core/services/tipo-delito.service';
import { UbicacionService } from '../../../core/services/ubicacion.service';
import { FiltrosService } from '../../../core/services/filtros.service';


@Component({
  selector: 'app-filtros',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './filtros.component.html',
  styleUrl: './filtros.component.css'
})
export class FiltrosComponent implements OnInit{
  @Output() filtrosAplicados = new EventEmitter<any>();
  filtroForm!: FormGroup;
  tipologias: ITipologia[] = [];
  delitos: IDelito[] = [];
  fuentes: IFuente[] = [];
  comunas: IComuna[] = [];
  barrios: IBarrio[] = [];
  tipoSeleccionado: 'consolidado' | 'especifico' | null = null;

  // Filtros comunes
  periodos = ['2023', '2024', '2025'];

  // Filtros específicos
  armas = ['Arma de fuego', 'Arma cortopunzante', 'Arma contundente', 'Sin arma'];
  generos = ['MASCULINO', 'FEMENINO'];

  constructor(private fb: FormBuilder,
    private fuenteService: FuenteService,
    private toastService: NotificacionService,
    private tipoDelitoService: TipoDelitoService,
    private comunaService: UbicacionService,
    private filtroService: FiltrosService

  ) { }

  ngOnInit(): void {
    this.loadFuentes();
    this.loadTipologias();
    this.loadComunas();
  
    this.filtroForm = this.fb.group({
      tipo: [null],
      periodo: [''],
      fuente: [''],
      tipologia: [''],
      delito: [''],
      comuna: [''],
      barrio: [''],
      arma: [''],
      genero: ['']
    });
  }

  onTipoChange(event: Event) {
    const Seleccionado = (event.target as HTMLSelectElement).value as 'consolidado' | 'especifico';
    this.tipoSeleccionado = Seleccionado;

    if (Seleccionado === 'consolidado') {
      this.filtroForm.patchValue({
        tipologia: '',
          delito: '',
          comuna: '',
          barrio: '',
          arma: '',
          genero: ''
      });
    }
  }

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
    this.filtroForm.patchValue({ tipologia: tipologia, delito: '' });
  }

  onComunaChange(event: Event): void {
    const comuna = (event.target as HTMLSelectElement).value;
    const encontrada = this.comunas.find(c => c.nombre === comuna);
    this.barrios = encontrada ? encontrada.barrios : [];
    this.filtroForm.patchValue({ comuna, barrio: '' });
  }

  aplicarFiltros() {
    const filtros = this.filtroForm.value;
    const body={
      periodo: Number(filtros.periodo) || 0,
      fuente: filtros.fuente || '',
      delito: filtros.delito || '',
      comuna: filtros.comuna || '',
      barrio: filtros.barrio || '',
      arma: filtros.arma || '',
      genero: filtros.genero || ''
    }
    
    this.filtroService.getHechosDelictivosFilter(body).subscribe({
      next: (response) => {
        if (response.data && response.data.length > 0) {
          this.filtrosAplicados.emit({
            tipo: filtros.tipo,
            data: response.data
          });
        } else {
          this.toastService.show('info', 'Sin resultados', 'No se encontraron datos con los filtros aplicados.');
          this.filtrosAplicados.emit({ tipo: filtros.tipo, data: [] });
        }
      },
      error: () => {
        this.filtrosAplicados.emit({ tipo: filtros.tipo, data: [] });
      }
    });
  }

}
