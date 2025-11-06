import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { getToken } from './token.util';

export function isAuthenticated(): boolean {
    return !!getToken('access-token');
  }
  
export const generalGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
    
  const isLoggedIn = isAuthenticated();
  if (!isLoggedIn) {
    // Optionally redirect to login page
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  return true;
};

export const loginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
    
  const isLoggedIn = isAuthenticated();
  if (isLoggedIn) {
    // Optionally redirect to home page
    router.navigate(['']);
    return false;
  }

  return true;
};
