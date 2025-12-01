import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IDetalleInforme } from '../../core/models/Informe.model';
import { InformesService } from '../../core/services/informes.service';
import { NotificacionService } from '../../shared/services/notificacion.service';

@Component({
  selector: 'app-administrar-informes',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './administrar-informes.component.html',
  styleUrl: './administrar-informes.component.css'
})
export class AdministrarInformesComponent {
  informes: IDetalleInforme[]=[];
  informeForm: FormGroup;
  selectedFile: File | null = null;

  constructor(private fb: FormBuilder,
    private informesService: InformesService,
    private toastService: NotificacionService) {
    this.informeForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required]
    });
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onSubmit(): void {
    if (this.informeForm.valid ) {
      if (this.selectedFile) {
        const informe = {
          nombre: this.informeForm.get('nombre')?.value,
          descripcion: this.informeForm.get('descripcion')?.value,
          archivo: null // El archivo se debe enviar por separado ;)
        };

        this.informesService.postinformes(informe, this.selectedFile).subscribe({
          next: (response) => {
            console.log('Informe subido exitosamente', response);
            this.toastService.show('success', 'Documento', response.message);
          },
          error: (error) => {
            this.toastService.show('error','Error Creación usuario: ', error.message);
          }
        });
      } else {
        console.error('archivo no seleccionado');
      }
    } else {
      console.error('Formulario inválido ');
    }
  }

  ngOnInit(): void{
    this.informesService.getInformes().subscribe({
      next: (response)=>{
        this.informes=response.data;
      },error: (error) => {
        this.toastService.show('error','Error fetching users:', error);
      }
    })
  }

  statusInforme(informe: IDetalleInforme):void{
    debugger;
    informe.accesoPublico = !informe.accesoPublico;
    console.log(informe.accesoPublico, informe.idInforme);
    this.informesService.publicarInforme(informe.idInforme!, informe.accesoPublico).subscribe({
      next: (response)=>{
          this.toastService.show('success','Estado informe: ', response.message);   
      },error:(error)=>{
        this.toastService.show('error','Estado informe: ', error)
      }
    })
  }
}
