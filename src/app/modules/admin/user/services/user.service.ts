import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { IUserCreateResponse, IUserRequest, IUserUpdateRequest } from '../interfaces';
import { Observable } from 'rxjs';

@Service()
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.API_URL;

  public create_user(data: IUserRequest): Observable<IUserCreateResponse> {
    const url = `${this.api}/administracion/users`;
    return this.http.post<IUserCreateResponse>(url, data);
  }

  public update_user(data: IUserUpdateRequest, id: number): Observable<IUserCreateResponse> {
    const url = `${this.api}/administracion/users/${id}`;
    return this.http.put<IUserCreateResponse>(url, data);
  }

  public delete(id: number): Observable<void> {
    const url = `${this.api}/administracion/users/${id}`;
    return this.http.delete<void>(url);
  }
}
