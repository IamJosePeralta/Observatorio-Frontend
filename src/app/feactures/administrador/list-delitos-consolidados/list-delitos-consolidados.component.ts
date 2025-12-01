import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { IConsolidado } from '../../../core/models/Consolidado.model';
import { DelitoConsolidadoService } from '../../../core/services/delito-consolidado.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';

declare var bootstrap: any;
@Component({
  selector: 'app-list-delitos-consolidados',
  imports: [CommonModule],
  templateUrl: './list-delitos-consolidados.component.html',
  styleUrl: './list-delitos-consolidados.component.css'
})
export class ListDelitosConsolidadosComponent implements OnInit {
  consolidados: IConsolidado[] = [];
  loading = false;
  seleccionado: IConsolidado | null = null;

  @ViewChild('detallesModal') detallesModal!: ElementRef;
  modalInstance: any;

  constructor(private delitosConsolidadosService: DelitoConsolidadoService,
              private toastService: NotificacionService
  ) {}

  ngOnInit(): void {
    this.obtenerDelitosConsolidados();
  }

  obtenerDelitosConsolidados(): void {
    this.loading = true;
    this.delitosConsolidadosService.getDelitosConsolidados().subscribe({
      next: (response) => {
       if(response.succeeded){
        this.consolidados = response.data || [];
        this.loading = false;
       }        
      },
      error: (error) => {
        this.consolidados = [];
        this.loading = false;
        this.toastService.show('error', 'Error al obtener delitos consolidados:', error.message);
      }
    });
  }

  subtotal2024 = 0;
  subtotal2024Parcial = 0;
  subtotal2025 = 0;
  subtotalVAR = 0;
  subtotalPORC = 0;

  verDetalles(consolidado: IConsolidado) {
    this.seleccionado = consolidado;

    this.subtotal2024 = this.suma('2024');
    this.subtotal2024Parcial = this.suma('2024_parcial');
    this.subtotal2025 = this.suma('2025');
    this.subtotalVAR = this.subtotal2025 - this.subtotal2024;
    this.subtotalPORC =
    this.subtotal2024 && this.subtotal2024 !== 0 ? Math.round((this.subtotalVAR / this.subtotal2024) * 100): 0;

    this.modalInstance = new bootstrap.Modal(this.detallesModal.nativeElement);
    this.modalInstance.show();
  }

  suma(campo: string): number {
    if (!this.seleccionado?.subIndicadores) return 0;
    return this.seleccionado.subIndicadores.reduce(
      (total, ind) => total + (ind.valoresPorAnio[campo] || 0), 0
    );
  }

  cerrarDetalles() {
    this.modalInstance.hide();
    this.seleccionado = null;
  }

}
