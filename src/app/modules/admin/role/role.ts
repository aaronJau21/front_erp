import { Component, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Title } from '../../../shared/components/title/title';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { TABLE_DIRECTIVES } from '../../../shared/directives/table/table';
import { environment } from '../../../../environments/environment.development';
import { IResponseRole } from './interfaces';
import { AppIcon } from '../../../shared/components/icon/icon';
import { RouterLink } from '@angular/router';
import { AppButton } from '../../../shared/directives/button/button';

@Component({
  selector: 'app-role',
  imports: [Title, Pagination, TABLE_DIRECTIVES, AppIcon, RouterLink, AppButton],
  templateUrl: './role.html',
})
export class Role {
  page = signal(1);
  readonly pageSize = 10;

  // Se vuelve a pedir solo cada vez que cambia page()
  roles = httpResource<IResponseRole>(() => ({
    url: `${environment.API_URL}/administracion/role`,
    params: { page: this.page() },
  }));
}
