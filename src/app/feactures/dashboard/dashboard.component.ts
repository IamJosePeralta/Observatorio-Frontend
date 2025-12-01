import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { NotificacionService } from '../../shared/services/notificacion.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  @ViewChild('iframeRef') iframeRef!: ElementRef;

  //utilizar enviroment -_-
  powerBiUrl = 'https://app.powerbi.com/reportEmbed?reportId=2685863f-23d0-41e2-be36-0a36b0d70878&autoAuth=true&ctid=e2bf1c48-1dae-47ba-9808-67da61e2588d';

  sanitizer = inject(DomSanitizer);
  toastService = inject(NotificacionService);

  get safeUrl() {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.powerBiUrl);
  }

  openFullscreen() {
    const iframe = this.iframeRef.nativeElement as HTMLIFrameElement;

    const requestFullScreenFn =
      iframe.requestFullscreen ||
      (iframe as any).webkitRequestFullscreen ||
      (iframe as any).mozRequestFullScreen ||
      (iframe as any).msRequestFullscreen;

    if (requestFullScreenFn) {
      requestFullScreenFn.call(iframe);
    } else {
      this.toastService.show('info', 'Pantalla completa', 'Full Screen API no soportada');
    }
  }

}
