import { Component } from '@angular/core';
import { HeaderComponent } from "../../../feactures/landing/header/header.component";
import { TopbarComponent } from "../../../feactures/landing/topbar/topbar.component";
import { FooterComponent } from "../../../feactures/landing/footer/footer.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-landing-layout',
  imports: [HeaderComponent, TopbarComponent, RouterOutlet, FooterComponent],
  templateUrl: './landing-layout.component.html',
  styleUrl: './landing-layout.component.css'
})
export class LandingLayoutComponent {

}
