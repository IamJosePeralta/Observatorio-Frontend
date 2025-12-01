import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../core/services/auth-service.service';
import { UserService } from '../../../core/services/user.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { ChangePasswordComponent } from "../change-password/change-password.component";

@Component({
  selector: 'app-user-profile',
  imports: [CommonModule, ChangePasswordComponent],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {
  MostrarModal = false;
  user: any={};

  constructor(private authService: AuthServiceService,
              private userService: UserService,
              private toastService: NotificacionService
  ) { 
  }
  mostrarChangePassword(event: Event) {
    event.preventDefault();
    this.MostrarModal = true; 
  }

  cerrarModal() {
    this.MostrarModal = false;
  }

  ngOnInit():void{
    this.user = this.userService.getUsuario(this.authService.currentUser.email)
    .subscribe({
      next: (response) => {
        this.user = response.data;
      }
      , error: (error) => {
        this.toastService.show('error','Error fetching user data:', error)
        console.error('Error fetching user data:', error);
      }
    });
  }
  
  getFirstLetter(email: string): string {
    return email ? email.charAt(0).toUpperCase() : '';
  }
}
