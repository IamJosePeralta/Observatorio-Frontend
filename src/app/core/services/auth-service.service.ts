import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, map, Observable, throwError } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private apilogin = environment.apiUrlAccount + '/authenticate';
  private apiforgotPassword = environment.apiUrlAccount + '/forgot-password';
  private apiresetPassword = environment.apiUrlAccount + '/reset-password';

  constructor(private http: HttpClient,
              private router: Router
  ) { }

  login(email: string, password: string): Observable<any> {
    const body = { email, password };
    return this.http.post<any>(`${this.apilogin}`, body)
      .pipe(
        map(response => {
          if (response.succeeded) {
            localStorage.setItem('currentUser', JSON.stringify(response.data));
            localStorage.setItem('jwtToken', response.data.jwtToken);
            return response;

          } else {
            throw new Error(response.message || 'Error de autenticación');
          }
        }),
        catchError(error => throwError(() => new Error(error.message || 'Error de autenticación')))
      );
  }

  get currentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || '{}');
  }

  get currentUserRole() {
    return this.currentUser.roles || [];
  }

  get jwtToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  isTokenExpired(token: string): boolean {
    const decoded: any = jwtDecode(token);
    const now = Date.now().valueOf() / 1000;
    return decoded.exp < now;
  }

  getUserRoles(): string[] {
    const token = localStorage.getItem('jwtToken');
    if (!token) return [];

    try {
      const decoded: any = jwtDecode(token);
      return decoded.roles || [];
    } catch (err) {
      return [];
    }
  }

  getUserNameFromToken(): string | null {
    const token = localStorage.getItem('jwtToken');
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      return decoded.sub || null;
    } catch (err) {
      return null;
    }
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('jwtToken');
    if (!token) return false;

    try {
      const decoded: any = jwtDecode(token);
      const now = Date.now() / 1000;
      return decoded.exp > now;
    } catch {
      return false;
    }
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('jwtToken');
    this.router.navigate(['/login']);
  }

  resetPassword(email: string, token: string, newPassword: string, confirmPassword: string): Observable<any> {
    const body = { email, token, newPassword, confirmPassword };
    return this.http.post<any>(`${this.apiresetPassword}`,
      body).pipe(
        map(response => {
          if (response.succeeded) {
            return response;
          } else {
            throw new Error(response.message || 'Error al restablecer la contraseña');
          }
        }),
        catchError(error => {
          console.error('Error en forgotPassword:', error);
          return throwError(() => new Error(error.message || 'Error al enviar el correo de recuperación'));
        })
      );
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post<any>(
      `${this.apiforgotPassword}?email=${encodeURIComponent(email)}`,
      null
    ).pipe(
      map(response => {
        console.log('Respuesta recibida:', response);
        if (response.succeeded) {
          return response;
        } else {
          throw new Error(response.message || 'Error al enviar el correo de recuperación');
        }
      }),
      catchError(error => {
        console.error('Error en forgotPassword:', error);
        return throwError(() => new Error(error.message || 'Error al enviar el correo de recuperación'));
      })
    );
  }

}
