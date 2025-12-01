import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { RecuperarClaveComponent } from '../recuperar-clave/recuperar-clave.component';
import { AuthServiceService } from '../../../core/services/auth-service.service';
import { Router } from '@angular/router';
import { NotificacionService } from '../../../shared/services/notificacion.service';

@Component({
  selector: 'app-login',
  imports: [RecuperarClaveComponent,CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  mostrarModal = false;
  email = ''; 
  password = '';
  
  constructor(private authService: AuthServiceService,
              private router: Router,
              private toastService: NotificacionService
  ){

  }
  mostrarRecuperarClave(event: Event) {
    event.preventDefault();
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  login() {
    this.authService.login(this.email, this.password)
      .subscribe({
        next: (user) => {
          this.toastService.show('success', 'Inicio de sesión', user.message || 'Inicio de Sesión exitoso');
          setTimeout(() => {
            this.router.navigateByUrl('dashboard');
          }, 2000);
        },
        error: (err) => {
          this.toastService.show('error', 'Inicio de sesion', err.message || 'Credenciales invalidas')
        }
      });
  }
}
