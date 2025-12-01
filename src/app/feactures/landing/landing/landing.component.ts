import { Component } from '@angular/core';
import { SwiperComponent } from "../swiper/swiper.component";
import { SeccionPowerbiComponent } from "../seccion-powerbi/seccion-powerbi.component";
import { CardsComponent } from "../cards/cards.component";
import { CintaColaboradoresComponent } from "../../../shared/components/cinta-colaboradores/cinta-colaboradores.component";

@Component({
  selector: 'app-landing',
  imports: [SwiperComponent, SeccionPowerbiComponent, CardsComponent, CintaColaboradoresComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {

}
