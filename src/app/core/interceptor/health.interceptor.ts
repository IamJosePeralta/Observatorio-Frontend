import { HttpErrorResponse, HttpEvent, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NotificacionService } from '../../shared/services/notificacion.service';
import { catchError, EMPTY, Observable, switchMap, throwError } from 'rxjs';
import { HealthService } from '../services/health.service';

export const healthInterceptor: HttpInterceptorFn = (req, next):Observable<HttpEvent<unknown>> => {
  const toast = inject(NotificacionService);
  const healthbackService=inject(HealthService);
  console.log(req.url);
   if (req.url.includes('/health')) {
    return next(req);
  }
 
  return healthbackService.checkBackend().pipe(
    switchMap((status: boolean) => {
      if (status) {
        return next(req).pipe(
          catchError((error: HttpErrorResponse) => {
            if (error.status === 0) {
              // Esto significa que no hay conexión o el backend está caído
              toast.show(
                'error',
                'Estado del servidor',
                '❌ No se pudo contactar con el backend en el endpoint solicitado'
              );
              return EMPTY;
            }
            toast.handleHttpError(error);
            //respuesta con 400, 401, 404, 500, etc., manejamos desde el compoenente
            return throwError(() => error);
          })
        );
      } else {
        toast.show(
          'warning',
          'Estado del servidor',
          '⚠️ Estamos en mantenimiento, por favor intente más tarde'
        );
        return EMPTY;
      }
    }),
    catchError(() => {
      // fallo la verificacion del health
      toast.show(
        'error',
        'Estado del servidor',
        '❌ No se pudo contactar con el backend'
      );
      return EMPTY;
    })
  );
};
 