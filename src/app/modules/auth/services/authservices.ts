import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { ILoginResponse, ILoginRequest } from '../login/interfaces';

@Service()
export class AuthServices {
  private readonly http = inject(HttpClient);
  private readonly api = environment.API_URL;

  //  Login
  public login(data: ILoginRequest) {
    const url = `${this.api}/auth/login`;
    return this.http.post<ILoginResponse>(url, data);
  }
}
