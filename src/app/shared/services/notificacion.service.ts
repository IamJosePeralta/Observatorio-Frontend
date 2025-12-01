import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { ToastMessage, ToastType } from '../models/ToastMessage.model';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NotificacionService {

  private toastSubject = new Subject<ToastMessage>();
  toastState$ = this.toastSubject.asObservable();

  show(type: ToastType, title:string, message: string){
    this.toastSubject.next({type,title,message}); 
  }

  handleHttpError(error: HttpErrorResponse) {
    let title = 'Error del servidor';
    let message = 'Ocurrió un error inesperado.';

    if (error.error?.message) {
      message = error.error.message;
    }

    switch (error.status) {
      case 0:
        title = 'Sin conexión';
        message = '❌ No se pudo contactar con el servidor.';
        break;

      case 400:
        title = 'Solicitud incorrecta';
        message = error.error?.message || 'Datos enviados inválidos.';
        break;

      case 401:
        title = 'No autorizado';
        message = '⚠️ No tiene permisos para realizar esta acción.';
        break;

      case 403:
        title = 'Acceso denegado';
        message = '🚫 No tiene acceso a este recurso.';
        break;

      case 404:
        title = 'No encontrado';
        message = '❗ El recurso solicitado no existe.';
        break;

      case 500:
        title = 'Error interno';
        message = '💥 Ocurrió un error en el servidor.';
        break;

      default:
        message = error.error?.message || `Error inesperado (código ${error.status})`;
        break;
    }

    this.show('error', title, message);
  }


}
