import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServiceService } from '../../../core/services/auth-service.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recuperar-clave',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './recuperar-clave.component.html',
  styleUrl: './recuperar-clave.component.css'
})
export class RecuperarClaveComponent implements OnInit{
  @Output() cerrar = new EventEmitter<void>();
  form!: FormGroup;
  
  ngOnInit(){
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }
 
  constructor(private fb: FormBuilder, 
              private authService: AuthServiceService,
              private toastService: NotificacionService,
              private router: Router
  ) {}

  onSubmit() {  

    const email = this.form.get('email')?.value;
    const obs$ = this.authService.forgotPassword(email);
    console.log('Tipo de obs$:', obs$);

    this.authService.forgotPassword(email).subscribe({
      next: (response) => {
        console.log('Respuesta:', response);
        this.toastService.show(
          'success',
          'Recuperar contraseña: ',
          response.message || 'Revisa tu correo para restablecer la contraseña.'
        );
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.toastService.show(
          'error',
          'Recuperar Contraseña: ',
          err.message || 'Error al procesar la solicitud.'
        );
      }
    });
  }
}
