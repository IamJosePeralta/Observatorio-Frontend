import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IFuente } from '../../../core/models/Fuente.model';
import { FuenteService } from '../../../core/services/fuente.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';

@Component({
  selector: 'app-form-fuentes',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './form-fuentes.component.html',
  styleUrl: './form-fuentes.component.css'
})
export class FormFuentesComponent implements OnInit{
  fuenteForm!: FormGroup;
  fuente: IFuente = {
    nombre: ''
  };
  constructor(private fuenteService: FuenteService,
    private toastService: NotificacionService,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.fuenteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  onSubmit(): void {
    if (this.fuenteForm.valid) {
      this.fuente = {
        ...this.fuenteForm.value,
        nombre: this.fuenteForm.get('nombre')?.value.toUpperCase()
      };

      this.fuenteService.postFuente(this.fuente).subscribe({
        next: (response) => {
          this.toastService.show('success', 'Creacion', response.message);
          this.fuenteForm.reset();
        }, error: (error) => {
          this.toastService.show('error', 'Error Creación fuente: ', error.message);
        }
      });
    } else {
      this.toastService.show('warning', 'Validación', 'Por favor, complete el formulario correctamente.');
    }
  }

}
