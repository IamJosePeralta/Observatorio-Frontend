import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RolePermissionsService {
  private permisosPorRol: any ={
    Admin: ['panel-admin', 'dashboard', 'user', 'datos', 'consultas', 'gestion-informes'],
    Basic: ['dashboard', 'datos', 'consultas']
  };
  getPermisos(rol: string): string[] {
    return this.permisosPorRol[rol] || [];
  }

  tienePermiso(rol: string, modulo: string): boolean {
    return this.permisosPorRol[rol]?.includes(modulo) || false;
  }

  constructor() { }
}
