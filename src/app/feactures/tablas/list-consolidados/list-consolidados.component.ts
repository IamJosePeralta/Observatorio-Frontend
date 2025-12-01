import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-list-consolidados',
  imports: [CommonModule],
  templateUrl: './list-consolidados.component.html',
  styleUrl: './list-consolidados.component.css'
})
export class ListConsolidadosComponent {
  @Input() data: any[] = [];
  @Output() verDetalle = new EventEmitter<any>();

  onVerDetalle(item: any) {
    this.verDetalle.emit(item);
  }
}
