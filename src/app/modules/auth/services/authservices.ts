import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { ILoginResponse, ILoginRequest, ILogoutResponse, IUser } from '../interfaces';
import { finalize, map, Observable, shareReplay, tap } from 'rxjs';
import { SKIP_AUTH } from '../interceptors/jwt-interceptor';

@Service()
export class AuthServices {
  private readonly http = inject(HttpClient);
  private readonly api = environment.API_URL;
  private refreshing$: Observable<string> | null = null;

  // Permisos del usuario en sesión; los llena me(), que authGuard llama al entrar.
  // Solo deciden qué se muestra: quien protege los datos es el API.
  public readonly permissions = signal<string[]>([]);
  public readonly can = (permission: string) => this.permissions().includes(permission);

  //  Login
  public login(data: ILoginRequest): Observable<ILoginResponse> {
    const url = `${this.api}/auth/login`;
    return this.http.post<ILoginResponse>(url, data, {
      context: new HttpContext().set(SKIP_AUTH, true),
    });
  }

  // Seve Token
  public saveToken(data: ILoginResponse): void {
    const token = data.access_token;

    localStorage.setItem('token', token);
  }

  // Logout
  public logout(): Observable<ILogoutResponse> {
    const url = `${this.api}/auth/logout`;
    return this.http.post<ILogoutResponse>(url, {});
  }

  // Me
  public me(): Observable<IUser> {
    const url = `${this.api}/auth/me`;
    return this.http
      .post<IUser>(url, {})
      .pipe(tap((user) => this.permissions.set(user.permissions ?? [])));
  }

  // Refresh: cambia el token (aunque esté vencido) por uno nuevo y lo guarda.
  // Si llegan varios 401 a la vez, todos esperan el mismo refresh: el token viejo
  // queda en la blacklist tras usarlo, así que un segundo refresh con él fallaría.
  public refreshToken(): Observable<string> {
    const url = `${this.api}/auth/refresh`;
    const token = localStorage.getItem('token') ?? '';

    this.refreshing$ ??= this.http
      .post<ILoginResponse>(
        url,
        {},
        {
          // SKIP_AUTH: que el interceptor no lo toque (si fallara, entraría en bucle)
          context: new HttpContext().set(SKIP_AUTH, true),
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      .pipe(
        tap((res) => this.saveToken(res)),
        map((res) => res.access_token),
        finalize(() => (this.refreshing$ = null)),
        shareReplay(1),
      );

    return this.refreshing$;
  }

  public clearToken(): void {
    localStorage.removeItem('token');
  }
}
