import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthServiceService } from '../../../core/services/auth-service.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-reset-clave',
  imports: [ReactiveFormsModule],
  templateUrl: './reset-clave.component.html',
  styleUrl: './reset-clave.component.css'
})
export class ResetClaveComponent implements OnInit{
  token!: string;
  email!: string;
  form!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private authService: AuthServiceService,
    private router: Router,
    private toastService: NotificacionService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit() {
    let queryString = '';
  if (isPlatformBrowser(this.platformId)) {
    queryString = window.location.search;
  }
    const params = new URLSearchParams(queryString);
    this.token = params.get('token') || '';
    this.email = this.route.snapshot.queryParamMap.get('email') || '';
    this.form = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.form.value.password !== this.form.value.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    } else {
      this.resetPassword();
    }
  }

  resetPassword() {
    this.authService.resetPassword(this.email, this.token, this.form.value.password!, this.form.value.confirmPassword!)
      .subscribe({
        next: (response) => {
          this.toastService.show('success', 'Restablecer contraseña: ', response.message || 'contraseña actualizada con éxito.');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.toastService.show('error', 'Restablecer Contraseña: ', err.message || 'Error al procesar la solicitud.')
        }
      });
  }
}
