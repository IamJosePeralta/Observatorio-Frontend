import { Component } from '@angular/core';
import { NavSupIntComponent } from "../nav-sup-int/nav-sup-int.component";
import { CommonModule, NgClass } from '@angular/common';
import { AuthServiceService } from '../../services/auth-service.service';
import { filter } from 'rxjs';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { RolePermissionsService } from '../../services/role-permissions.service';


@Component({
  selector: 'app-intranet-layout',
  imports: [NavSupIntComponent, RouterOutlet, RouterModule, NgClass, CommonModule],
  templateUrl: './intranet-layout.component.html',
  styleUrl: './intranet-layout.component.css'
})
export class IntranetLayoutComponent {
  isDatosActive = false;
  isUserActive = false;
  nombreUsuario= '';
  modulosVisibles: string[] = [];
  

  constructor(private router: Router,
              private authService: AuthServiceService,
              private permisosRolService: RolePermissionsService
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        const currentUrl = this.router.url;
        this.isDatosActive =
          currentUrl.includes('/datos-consolidados') ||
          currentUrl.includes('/datos-especificos');
        this.isUserActive = currentUrl.includes('/user') ||
          currentUrl.includes('/create-user')||
          currentUrl.includes('/edit-user');
      });
  }
  
  ngOnInit() {
    const currentUser = this.authService.currentUser;
    const roles = this.authService.currentUserRole;
    //const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.nombreUsuario = currentUser.username || '';
    const rol = roles.length ? roles[0] :'Admin'; //basic asi noo se rompe verificar el back 
    this.modulosVisibles = this.permisosRolService.getPermisos(rol);
  }

  logout(){
    this.authService.logout();
  }
}
