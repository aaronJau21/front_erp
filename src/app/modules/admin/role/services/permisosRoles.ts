import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { IRoleReponse, IRolesRequest } from '../interfaces';
import { Observable } from 'rxjs';

@Service()
export class PermisosRolesServices {
  private readonly http = inject(HttpClient);
  private readonly api = environment.API_URL;

  public createRole(data: IRolesRequest): Observable<IRoleReponse> {
    const url = `${this.api}/administracion/role`;
    return this.http.post<IRoleReponse>(url, data);
  }

  public update(data: IRolesRequest, id: number): Observable<IRoleReponse> {
    const url = `${this.api}/administracion/role/${id}`;
    return this.http.put<IRoleReponse>(url, data);
  }

  public delete(id: number): Observable<void> {
    const url = `${this.api}/administracion/role/${id}`;
    return this.http.delete<void>(url);
  }
}
