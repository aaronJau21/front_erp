import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () =>
  !!localStorage.getItem('token') || inject(Router).createUrlTree(['/auth/login']);
