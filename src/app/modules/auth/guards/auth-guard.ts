import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/authservices';
import { catchError, map, of } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const auth = inject(AuthServices);
  const toLogin = router.createUrlTree(['/auth/login']);

  // sin token ni preguntamos
  if (!localStorage.getItem('token')) return toLogin;

  return auth.me().pipe(
    map(() => true),
    catchError(() => {
      auth.clearToken();
      return of(toLogin);
    }),
  );
};
