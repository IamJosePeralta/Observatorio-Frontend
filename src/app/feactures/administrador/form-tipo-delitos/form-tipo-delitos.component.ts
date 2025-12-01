import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TipoDelitoService } from '../../../core/services/tipo-delito.service';
import { ITipoDelito } from '../../../core/models/Tipologia.model';
import { NotificacionService } from '../../../shared/services/notificacion.service';

@Component({
  selector: 'app-form-tipo-delitos',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './form-tipo-delitos.component.html',
  styleUrl: './form-tipo-delitos.component.css'
})
export class FormTipoDelitosComponent implements OnInit{
  tipoDelitoForm!: FormGroup;
  tipoDelito: ITipoDelito = {
    tipologia: '',
    nombreTipo: ''
  };
  tipologias: any[] = [];

  constructor(
    private tipoDelitoService: TipoDelitoService,
    private toastService: NotificacionService,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.tipoDelitoForm = this.fb.group({
      tipologia: ['', Validators.required],
      nombreTipo: ['', [Validators.required, Validators.minLength(3)]]
    });
    this.uploadTipologias();
  }

  uploadTipologias(): void {
    this.tipoDelitoService.getTipologias().subscribe({
      next: (response)=>{
        this.tipologias = response.data;
      },
      error: (err)=>{
        this.toastService.show('error', 'Cargar tipologias: ', err.message);
      }
    });
  }

  onSubmit(): void {
    if (this.tipoDelitoForm.valid) {
      this.tipoDelito = {
        ...this.tipoDelitoForm.value,
        tipologia: this.tipoDelitoForm.get('tipologia')?.value.toUpperCase(),
        nombreTipo: this.tipoDelitoForm.get('nombreTipo')?.value.toUpperCase()
      };
      this.tipoDelitoService.postTipoDelito(this.tipoDelito).subscribe({
        
        next: (response) => {
          this.toastService.show('success', 'Creación', response.message );
          this.tipoDelitoForm.reset();
        },
        error: (error) => {
          this.toastService.show('error', 'Error al crear el tipo de delito: ', error.message);
        }
      });
    } else {
      this.toastService.show('warning', 'Validación', 'Por favor, complete el formulario correctamente.');
    }
  }
}
