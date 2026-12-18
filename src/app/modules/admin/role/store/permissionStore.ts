import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { IPermissionsReponse } from '../interfaces';
import { environment } from '../../../../../environments/environment.development';

@Service()
export class PermissionStore {
  public readonly permissions = httpResource<IPermissionsReponse>(() => ({
    url: `${environment.API_URL}/administracion/permisos`,
  }));
}
