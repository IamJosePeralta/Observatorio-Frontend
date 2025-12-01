import { Component } from '@angular/core';
import { FiltrosComponent } from "../filtros/filtros.component";
import { CommonModule } from '@angular/common';
import { ListEspecificosComponent } from "../../tablas/list-especificos/list-especificos.component";
import { ListConsolidadosComponent } from "../../tablas/list-consolidados/list-consolidados.component";
import { ExportarService } from '../../../core/services/exportar.service';
import {saveAs} from 'file-saver';

@Component({
  selector: 'app-consultas',
  imports: [FiltrosComponent, CommonModule, ListEspecificosComponent, ListConsolidadosComponent],
  templateUrl: './consultas.component.html',
  styleUrl: './consultas.component.css'
})
export class ConsultasComponent {
  tipoSeleccionado: 'especifico' | 'consolidado' | null = null;
  resultados: any[] = [];
  constructor(private exportService: ExportarService){

  }
  
  onFiltrosAplicados(event: any) {
   this.tipoSeleccionado = event.tipo;
   this.resultados = event.data || [];
  }
  
  //EXPORTACION
  exportar(tipo: string) {
    debugger;
    if (!this.resultados || this.resultados.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    const fecha = new Date().toISOString().slice(0, 10);
    const nombreArchivo = `reporte_filtrado_${fecha}`;

    const headers = Object.keys(this.resultados[0]);
    const rows = this.resultados.map((r: any) =>
      Object.values(r).map(v => {
        if (v == null) return '';
        if (typeof v === 'object') {
          return JSON.stringify(v);
        }
        return v.toString();
      })
    );

    switch (tipo) {
      case 'pdf':
        this.exportService.exportarPDF(nombreArchivo, headers, rows).subscribe({
          next: (blob) => saveAs(blob, `${nombreArchivo}.pdf`),
          error: (err) => {
            console.error('Error al exportar PDF:', err);
            alert('Ocurrió un error al generar el PDF');
          }
        });
        break;

      case 'xlsx':
        this.exportService.exportarExcel(headers, rows).subscribe({
          next: (blob) => saveAs(blob, `${nombreArchivo}.xlsx`),
          error: (err) => {
            console.error('Error al exportar Excel:', err);
            alert('Ocurrió un error al generar el archivo Excel');
          }
        });
        break;

      case 'csv':
        this.exportService.exportarCSV(headers, rows).subscribe({
          next: (blob) => saveAs(blob, `${nombreArchivo}.csv`),
          error: (err) => {
            console.error('Error al exportar CSV:', err);
            alert('Ocurrió un error al generar el archivo CSV');
          } 
        });
        break;

      default:
        console.warn('Formato de exportación no reconocido:', tipo);
    }
  }
}
