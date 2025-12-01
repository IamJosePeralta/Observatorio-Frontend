import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthServiceService } from '../../services/auth-service.service';

@Component({
  selector: 'app-nav-sup-int',
  imports: [RouterLink],
  templateUrl: './nav-sup-int.component.html',
  styleUrl: './nav-sup-int.component.css'
})
export class NavSupIntComponent {
  seccion = '';
  constructor(private router: Router, 
    public authService: AuthServiceService) { 
    this.setSection(this.router.url);
  }

  getFirstLetter(email: string): string {
    return email ? email.charAt(0).toUpperCase() : '';
  }

  ngOnInit() {
    this.setSection(this.router.url);   
    this.router.events.subscribe(() => {
      this.setSection(this.router.url);
    });
  }

  private setSection(url: string) {
    const section = url.split('/')[1];
    this.seccion = section ? section.toUpperCase() : 'HOME';
  }

  logout():void {
    try{
      this.authService.logout();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  }
}
