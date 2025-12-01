import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IFuente } from '../../../core/models/Fuente.model';
import { ITipologia, IDelito } from '../../../core/models/Tipologia.model';
import { FuenteService } from '../../../core/services/fuente.service';
import { TipoDelitoService } from '../../../core/services/tipo-delito.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { VariablesDelitoService } from '../../../core/services/variables-delito.service';


@Component({
  selector: 'app-form-variables-delitos',
  imports: [CommonModule,ReactiveFormsModule, FormsModule],
  templateUrl: './form-variables-delitos.component.html',
  styleUrl: './form-variables-delitos.component.css'
})
export class FormVariablesDelitosComponent implements OnInit{
  variableDelitoForm!: FormGroup;
  fuentes: IFuente[] = [];
  tipologias: ITipologia[] = [];
  delitos: IDelito[] = [];
  variablesDelito: any[] = []; 
  delitoSeleccionado: string = '';
  isEditing: boolean = false;
  variableEditando: string = '';

  constructor(
    private fb: FormBuilder,
    private toastService: NotificacionService,
    private variableDelitoService: VariablesDelitoService,
    private fuenteService: FuenteService,
    private tipoDelitoService: TipoDelitoService
  ) {}

  ngOnInit(): void {
    this.variableDelitoForm = this.fb.group({
      nombre: ['', Validators.required],
      unidad: [''],
      fuente: ['', Validators.required],
      delitos: ['', Validators.required]
    });

    this.loadFuentes();
    this.loadTipologias();
    this.loadAllVariables();
  }

  loadAllVariables(): void {
    this.variableDelitoService.getAllVariablesDelito().subscribe({
      next: (response) => {
        if (response && response.data) {
          this.variablesDelito = response.data;
        } else {
          this.variablesDelito = [];
        }
      },
      error: (error) => {
        this.toastService.show('error', 'Error al cargar variables de delito', error);
      }
    });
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

  loadTipologias(): void {
    this.tipoDelitoService.getTipologias().subscribe({
      next: (response) => {
        if (response.succeeded) this.tipologias = response.data;
      },
      error: (error) => {
        this.toastService.show('error', 'Error cargando tipologías', error);
      }
    });
  }

  onTipologiaChange(event: Event): void {
    const tipologia = (event.target as HTMLSelectElement).value;
    const encontrada = this.tipologias.find(t => t.tipologia === tipologia);
    this.delitos = encontrada ? encontrada.delitos : [];
    this.variableDelitoForm.patchValue({ delito: '' });
  }

  getVariables(): void {
    const delito = this.variableDelitoForm.get('delitos')?.value;
    if (!delito) {
      this.toastService.show('warning', 'Selecciona un delito', 'Debes elegir un delito antes de consultar');
      return;
    }
    this.delitoSeleccionado = delito;
    this.variableDelitoService.getVariablesByCrime(delito).subscribe({
      next: (response) => {
        this.variablesDelito = response.data || [];
      },
      error: (error) => {
        this.toastService.show('error', 'Error consultando variables', error);
      }
    });
  }

  onSubmit(): void {
    if (this.variableDelitoForm.invalid) {
      this.toastService.show('error', 'Formulario inválido', 'Completa los campos requeridos');
      return;
    }

    const formValue = this.variableDelitoForm.value;
    if(this.isEditing){
      this.variableDelitoService.putVariableDelito(formValue.nombre, formValue.delitos).subscribe({
        next: (response) => {
          this.toastService.show('success', 'Variable actualizada correctamente', response.message);
          this.isEditing = false;
          this.variableEditando = '';
          this.variableDelitoForm.reset();
          this.loadAllVariables();
        },
        error: (error) => {
          this.toastService.show('error', 'Error al actualizar variable', error);
        }
      });
    }else{
    const  payload = [{
      nombre: formValue.nombre,
      unidad: formValue.unidad,
      fuente: formValue.fuente,
      delitos: [formValue.delitos]
    }];

    this.variableDelitoService.postVariableDelito(payload).subscribe({
      next: (response) => {
        this.toastService.show('success', 'Variable registrada exitosamente', response.message);
        this.loadAllVariables(); // recargar tabla
        this.variableDelitoForm.reset();
      },
      error: (error) => {
        this.toastService.show('error', 'Error al registrar variable', error);
      }
    });
    }
  }

  editarVariable(variable: any): void {
    this.isEditing = true;
    this.variableEditando = variable.nombre;
    this.variableDelitoForm.patchValue({
      nombre: variable.nombre,
      unidad: variable.unidad,
      fuente: variable.fuente,
      delitos: this.delitoSeleccionado
    });
  }

  cancelarEdicion(): void {
    this.isEditing = false;
    this.variableEditando = '';
    this.variableDelitoForm.reset();
  }

}
