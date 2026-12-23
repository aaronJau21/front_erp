import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/authservices';

// Va en rutas hijas de authGuard, que ya cargó los permisos. Sin permiso, vuelve al inicio.
export const permissionGuard =
  (permission: string): CanActivateFn =>
  () =>
    inject(AuthServices).can(permission) || inject(Router).createUrlTree(['/']);
