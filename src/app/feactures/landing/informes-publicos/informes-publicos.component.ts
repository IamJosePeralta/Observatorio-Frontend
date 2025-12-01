import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IDetalleInforme } from '../../../core/models/Informe.model';
import { InformesService } from '../../../core/services/informes.service';
import { NotificacionService } from '../../../shared/services/notificacion.service';
import { HealthService } from '../../../core/services/health.service';
import { tick } from '@angular/core/testing';

@Component({
  selector: 'app-informes-publicos',
  imports: [CommonModule],
  templateUrl: './informes-publicos.component.html',
  styleUrl: './informes-publicos.component.css'
})
export class InformesPublicosComponent {
  informes: IDetalleInforme[]=[];
  backendOk: boolean= false;

  constructor(private informesService: InformesService,
              private toastService: NotificacionService,
              private healtbackService: HealthService
   ) {}

  ngOnInit(): void {
    this.cargarInformes();

    //this.healtbackService.checkBackend().subscribe(status=>{
     // this.backendOk = status;
      //if(this.backendOk){
       // this.cargarInformes();
      //}else{
        //this.toastService.show('warning','Status server', '⚠️ Estamos en manteniento, por favor intente mas tarde')
      //}
   // })
  }

  cargarInformes():void{
    this.informesService.getInformesPublicados().subscribe({
      next: (response)=>{
        this.informes=response.data;
      },error: (error) => {
        this.toastService.show('error','Error fetching users:', error);
      }
    })
  }
}
