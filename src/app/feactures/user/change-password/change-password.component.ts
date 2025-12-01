import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServiceService } from '../../../core/services/auth-service.service';
import { UserService } from '../../../core/services/user.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent implements OnInit{
  @Output() cerrar = new EventEmitter<void>();
  changePasswordForm!: FormGroup;
  userName: string = '';

  constructor(private fb: FormBuilder,
    private authService: AuthServiceService,
    private userService: UserService,
    private toastService: NotificacionService) { }

    ngOnInit(): void {
      this.userName = this.authService.getUserNameFromToken() || '';
      this.changePasswordForm = this.fb.group({
        currentPassword: ['', Validators.required],
        newPassword: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            //Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
          ]
        ],
        confirmPassword: ['', Validators.required]
      }, { validators: this.passwordMatchValidator });
    }
  
    // Validación de confirmación
    passwordMatchValidator(form: FormGroup) {
      const newPassword = form.get('newPassword')?.value;
      const confirmPassword = form.get('confirmPassword')?.value;
      return newPassword === confirmPassword ? null : { mismatch: true };
    }

  onSubmit() {
    if (this.changePasswordForm.valid) {
      const { currentPassword, newPassword } = this.changePasswordForm.value;

      this.userService.putChangePassword(this.userName, newPassword, currentPassword)
        .subscribe({
          next: (response) => {
            console.log('Respuesta:', response);
            this.toastService.show(
              'success',
              'Actualizar contraseña: ',
              response.message
            );
            //por seguridad se cierra sesion y se redirige al login :)
            setTimeout(()=>{
              this.authService.logout();
            }, 1000);
          },
          error: (err) => {
            this.toastService.show(
              'error',
              'actualizar Contraseña: ',
              err.message || 'Error al procesar la solicitud.'
            );
          }
        });
    }
  }

}
