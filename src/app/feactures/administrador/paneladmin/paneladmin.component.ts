import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ListDelitosConsolidadosComponent } from "../list-delitos-consolidados/list-delitos-consolidados.component";
import { FormFuentesComponent } from "../form-fuentes/form-fuentes.component";
import { FormTipoDelitosComponent } from "../form-tipo-delitos/form-tipo-delitos.component";
import { FormVariablesDelitosComponent } from "../form-variables-delitos/form-variables-delitos.component";
import { DashboardDelitosComponent } from "../dashboard-delitos/dashboard-delitos.component";

@Component({
  selector: 'app-paneladmin',
  imports: [CommonModule, ListDelitosConsolidadosComponent, FormFuentesComponent, FormTipoDelitosComponent, FormVariablesDelitosComponent, DashboardDelitosComponent],
  templateUrl: './paneladmin.component.html',
  styleUrl: './paneladmin.component.css'
})
export class PaneladminComponent {
  formularioVisible: string | null = null;

  mostrarFormulario(formulario: string) {
    this.formularioVisible = formulario;
  }
}
