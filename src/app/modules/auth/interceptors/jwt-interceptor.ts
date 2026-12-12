import {
  HttpContextToken,
  HttpErrorResponse,
  type HttpInterceptorFn,
  type HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthServices } from '../services/authservices';

export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);

const withToken = (req: HttpRequest<unknown>, token: string) =>
  req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (!token || req.context.get(SKIP_AUTH)) return next(req);

  const auth = inject(AuthServices);
  const router = inject(Router);

  return next(withToken(req, token)).pipe(
    catchError((err: unknown) => {
      if (!(err instanceof HttpErrorResponse) || err.status !== 401) return throwError(() => err);

      // 401: el token venció → pedimos uno nuevo y repetimos la petición UNA vez.
      return auth.refreshToken().pipe(
        catchError((refreshErr: unknown) => {
          // ya ni el refresh sirve (pasó JWT_REFRESH_TTL o token inválido): cerrar sesión
          auth.clearToken();
          router.navigateByUrl('/auth/login');
          return throwError(() => refreshErr);
        }),
        switchMap((newToken) => next(withToken(req, newToken))),
      );
    }),
  );
};
