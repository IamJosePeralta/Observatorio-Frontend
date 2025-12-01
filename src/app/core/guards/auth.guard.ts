import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  const token =localStorage.getItem('jwtToken');

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  try {
    const decoded: any = jwtDecode(token);
    const now = Date.now().valueOf() / 1000;

    if (decoded.exp < now) {
      localStorage.clear();
      router.navigate(['/login']);
      return false;
    }

    const expectedRoles = route.data['roles'] as string[];
    const userRoles = decoded.roles as string[];

    const hasAccess = expectedRoles.some(role => userRoles.includes(role));

    if (!hasAccess) {
      router.navigate(['/unauthorized']);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error decodificando token', error);
    localStorage.clear();
    router.navigate(['/login']);
    return false;
  }

};
