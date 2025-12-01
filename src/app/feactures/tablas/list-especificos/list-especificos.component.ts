import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

declare var bootstrap: any;
@Component({
  selector: 'app-list-especificos',
  imports: [CommonModule],
  templateUrl: './list-especificos.component.html',
  styleUrl: './list-especificos.component.css'
})
export class ListEspecificosComponent {
  @Input() data: any[] = [];
  @Output() verDetalle = new EventEmitter<any>();

  detalleSeleccionado: any = null;
  campoKeys: string[] = [];

  @ViewChild('detallesModal') detallesModal!: ElementRef;
  modalInstance: any;

  onVerDetalle(item: any) {
    this.detalleSeleccionado = item;

    // Obtener claves dinámicas de camposAdicionales si existen
    this.campoKeys = item?.camposAdicionales
      ? Object.keys(item.camposAdicionales)
      : [];

    // Inicializar modal si no existe
    if (!this.modalInstance) {
      this.modalInstance = new bootstrap.Modal(this.detallesModal.nativeElement, {
        backdrop: 'static',
        keyboard: false
      });
    }

    this.modalInstance.show();
  }

  cerrarModal() {
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
  }

  
}
