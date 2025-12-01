import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthServiceService } from '../services/auth-service.service'; 
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthServiceService);
  const router = inject(Router);
  const token = authService.jwtToken;

  const isPublicEndpoint =
    req.url.includes('/authenticate') ||
    req.url.includes('/forgot-password') ||
    req.url.includes('/reset-password');

    let authReq = req;
    if (token && !authService.isTokenExpired(token) && !isPublicEndpoint) {
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
  
    return next(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        // Si el backend devuelve 401 → token inválido o expirado
        if (error.status === 401) {
          authService.logout(); // limpia localStorage
          router.navigate(['/login']); // redirige al login
        }
        return throwError(() => error);
      })
    );
};