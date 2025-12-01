import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { IUserDetalles } from '../../../core/models/User.model';
import { UserService } from '../../../core/services/user.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { UserFilterPipe } from '../../../shared/pipe/user-filter.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule,RouterModule, UserFilterPipe,FormsModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit{
  selectedUser: IUserDetalles | null = null;
  showForm: boolean = false;
  users: IUserDetalles[] = []; 
  usuariosActivos: number = 0;
  usuariosInactivos: number = 0;
  loading: boolean = true;
  filtro: string='';
  
  constructor(private userService: UserService, private router: Router
              , private toastService: NotificacionService
  ) {}

  onAddUser(): void {
    this.router.navigate(['/create-user']); 
  }

  onEditUser(user: IUserDetalles): void {
    this.router.navigate(['/edit-user', user.email]);
  }

  onCloseForm(): void {
    this.showForm = false;
  }

  load(): void {
    this.loading = true;
    this.userService.getUsuarios().subscribe(
     {
      next: (response)=>{
        this.users = response.data;
        this.usuariosActivos = this.users.filter(u => u.enabled === true).length;
        this.usuariosInactivos = this.users.filter(u=> u.enabled === false).length;
        this.loading = false;

      },error: (error) => {
        this.toastService.show('error','Error fetching users:', error);
        this.loading = false;
      }

     });    
  }

  ngOnInit(): void{
    this.load();
  }

  statusUsuario(user: IUserDetalles): void {
    this.userService.putEnabledUsuario(user.identification,user.enabled).subscribe({
      next: (response) => {
        if(response.succeeded){
          this.toastService.show('success','Estado usuario:',response.message);
          this.load();
          console.log(response.message);
        }else{
          const mensaje= response.errors.join('\n');
          this.toastService.show('error','Estado usuario:',mensaje)
          console.error(response.message, response.errors);
        }
      },error:(err) => {
        this.toastService.show('error','Error al habilitar/deshabilitar el usuario:',err);
        console.error('Error al habilitar/deshabilitar el usuario:', err);
      }  
    });
  }

}
