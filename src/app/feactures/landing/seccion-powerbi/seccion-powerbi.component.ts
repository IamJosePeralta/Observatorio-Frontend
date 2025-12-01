import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

type TableroKey = 'homicidios' | 'delitos' | 'denuncias' | 'operatividad';
@Component({
  selector: 'app-seccion-powerbi',
  imports: [CommonModule],
  templateUrl: './seccion-powerbi.component.html',
  styleUrl: './seccion-powerbi.component.css'
})
export class SeccionPowerbiComponent {
  tableroSeleccionado: TableroKey | null = null;
  sanitizer = inject(DomSanitizer);
  tableros: { id: TableroKey, titulo: string, descripcion: string, icono: string }[] = [
    {
      id: 'homicidios',
      titulo: 'Homicidios Intencionales',
      descripcion: 'Tablero con los casos de homicidios registrados.',
      icono: 'bi bi-person-x-fill'
    },
    {
      id: 'delitos',
      titulo: 'Delitos de Impacto',
      descripcion: 'Análisis de delitos que afectan la seguridad.',
      icono: 'bi bi-shield-exclamation'
    },
    {
      id: 'denuncias',
      titulo: 'Denuncias',
      descripcion: 'Datos sobre denuncias ciudadanas reportadas.',
      icono: 'bi bi-flag-fill'
    },
    {
      id: 'operatividad',
      titulo: 'Operatividad',
      descripcion: 'Acciones realizadas por autoridades y resultados.',
      icono: 'bi bi-people-fill'
    }
  ];

  mostrarTablero(id: TableroKey) {
    this.tableroSeleccionado = id;
  }

  getIframeUrl(): SafeResourceUrl {
    const url = this.tableroSeleccionado ? environment.powerBiUrl[this.tableroSeleccionado] : '';
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
