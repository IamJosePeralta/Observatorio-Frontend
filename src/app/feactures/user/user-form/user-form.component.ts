import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { IUser, IUserDetalles } from '../../../core/models/User.model';

@Component({
  selector: 'app-user-form',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent implements OnInit{
  isEditMode: boolean = false;
  userForm!: FormGroup; 
  successMessage: string = '';
  errorMessage: string = '';
  emailParam: string = '';
  constructor(private userService: UserService,
              private formBuilder: FormBuilder,
              private route: ActivatedRoute,
              private toastService: NotificacionService,
              private router: Router
  ) { }
  
  ngOnInit(): void {
    this.userForm = this.formBuilder.group({
      identification:['',[Validators.required]],
      name:['',[Validators.required]],
      lastName:['',[Validators.required]],
      email:['',[Validators.required, Validators.email]],
      enabled:[true]
    });

    const email = this.route.snapshot.paramMap.get('email'); 
    this.emailParam = email ? email : '';
    if (email) {
      this.isEditMode = true;
      this.userService.getUsuario(email).subscribe({
        next: (response) => {
          const user: IUserDetalles = Array.isArray(response.data) ? response.data[0] : response.data;
            this.userForm.patchValue({
            identification: user.identification,
            name: user.name,
            lastName: user.lastName,
            email: user.email,
            userName: user.userName,
            enabled: user.enabled
            });
        }
        ,error: (error) => {
          this.toastService.show('error','Error fetching user details: ',error.message)
        }
      });   
    }
  }
  resetForm():void{
    this.userForm.reset();
    this.successMessage = '';
    this.errorMessage = '';
  }
  
  onSubmit():void{
    if(this.userForm.invalid) {
      this.toastService.show('warning','Campos: ','Por favor completar los campos de forma correcta.')
      return;
    }
    const user: IUserDetalles = this.userForm.value;
    const userRegister: IUser = this.userForm.value;
    if(this.isEditMode){
      this.onUpdate(user);
    }else{
      this.onCreateUser(userRegister);
    }
  }

  onCreateUser(user: IUser){
    debugger;
    const password= `${user.identification}Obs.`;
    user.password =password;
    user.confirmPassword = password;
    this.userService.postUsuario(user).subscribe({
      next: (response) => {
        this.toastService.show('success','Creacion: ','Usuario creado sastifactoriamente'+ response.message);
        this.userForm.reset();
      },error: (error) => {
        this.toastService.show('error','Error Creación usuario: ', error.message);
      }
    });

  }
  onUpdate(user: IUserDetalles): void{
    this.userService.putUsuario(user, this.emailParam).subscribe({
      next: (response) => {
        this.toastService.show('success','Actualización: ',response.message);
        this.userForm.reset();
        this.router.navigate(['/user-list']);
      }
      ,error: (error) => {
        this.toastService.show('error','Error actualización usuario: ', error.message);
      }
    });
  }

}
