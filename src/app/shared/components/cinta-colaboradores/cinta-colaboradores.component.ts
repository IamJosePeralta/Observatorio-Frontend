import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cinta-colaboradores',
  imports: [CommonModule],
  templateUrl: './cinta-colaboradores.component.html',
  styleUrl: './cinta-colaboradores.component.css'
})
export class CintaColaboradoresComponent implements OnInit {
  logos = [
    { src: 'Seguridad-vector-color.png', alt: 'Alcaldía de Valledupar' },
    { src: 'logopolicia.png', alt: 'Policía Nacional' },
    { src: 'logoFiscalia.png', alt: 'Fiscalía General de la Nación' },
    { src: 'logoUPC.png', alt: 'Universidad Popular del Cesar' },
    { src: 'LogoAreandina.png', alt: 'Fundación Universitaria del Área Andina' },
    { src: 'logoMedicinaLegal.png', alt: 'Medicina Legal y Ciencias Forences'},
    { src: 'logoICBF.png', alt: 'Intituto Colombiano del Bienestar Familiar'}
  ];
  ngOnInit(): void {
    this.logos = [...this.logos, ...this.logos, ...this.logos]; 
  }
}
