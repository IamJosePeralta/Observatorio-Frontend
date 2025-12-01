import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ToastMessage } from '../models/ToastMessage.model';
import { NotificacionService } from '../services/notificacion.service';

@Component({
  selector: 'app-toast',
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css'
})
export class ToastComponent implements OnInit{
  toasts: ToastMessage[]=[];

  notificationService= inject(NotificacionService);

  ngOnInit() {
    this.notificationService.toastState$.subscribe((toast: ToastMessage) => {
      this.toasts.push(toast);
      setTimeout(() => this.removeToast(toast), 5000); //auto destruir en 5 segundos
    });
  }

  removeToast(toast: ToastMessage) {
    this.toasts = this.toasts.filter(t => t !== toast);
  }

  getToastClass(type: string) {
    return {
      'toast-success': type === 'success',
      'toast-error': type === 'error',
      'toast-info': type === 'info',
      'toast-warning': type === 'warning'
    };
  }

  getIconClass(type: string) {
    switch (type) {
      case 'success': return 'bi bi-check-circle-fill';
      case 'error': return 'bi bi-x-circle-fill';
      case 'info': return 'bi bi-info-circle-fill';
      case 'warning': return 'bi bi-exclamation-circle-fill';
      default: return 'bi bi-bell-fill';
    }
  }
}
