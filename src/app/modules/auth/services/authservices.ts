import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { ILoginResponse, ILoginRequest } from '../login/interfaces';
import { Observable } from 'rxjs';

@Service()
export class AuthServices {
  private readonly http = inject(HttpClient);
  private readonly api = environment.API_URL;

  //  Login
  public login(data: ILoginRequest): Observable<ILoginResponse> {
    const url = `${this.api}/auth/login`;
    return this.http.post<ILoginResponse>(url, data);
  }

  public saveToken(data: ILoginResponse): void {
    const token = data.access_token;

    localStorage.setItem('token', token);
  }
}
