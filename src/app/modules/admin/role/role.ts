import { Component, debounced, inject, linkedSignal, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Title } from '../../../shared/components/title/title';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { TABLE_DIRECTIVES } from '../../../shared/directives/table/table';
import { environment } from '../../../../environments/environment.development';
import { IResponseRole, IRole } from './interfaces';
import { AppIcon } from '../../../shared/components/icon/icon';
import { RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { AppButton } from '../../../shared/directives/button/button';
import { AppInput } from '../../../shared/directives/input/input';
import { AuthServices } from '../../auth/services/authservices';
import { PermisosRolesServices } from './services/permisosRoles';

@Component({
  selector: 'app-role',
  imports: [Title, Pagination, TABLE_DIRECTIVES, AppIcon, RouterLink, AppButton, AppInput],
  templateUrl: './role.html',
})
export class Role {
  private readonly services = inject(PermisosRolesServices)
  protected readonly can = inject(AuthServices).can;
  
  search = signal('');
  // espera 300 ms sin teclear antes de pedir
  private readonly searchTerm = debounced(this.search, 300);

  // vuelve a la página 1 cuando cambia la búsqueda
  page = linkedSignal({ source: () => this.searchTerm.value(), computation: () => 1 });
  readonly pageSize = 10;


  // Se vuelve a pedir solo cada vez que cambia page() o la búsqueda
  roles = httpResource<IResponseRole>(() => ({
    url: `${environment.API_URL}/administracion/role`,
    params: { page: this.page(), search: this.searchTerm.value() },
  }));

  public delete(role: IRole) {
    if (!confirm(`¿Eliminar el rol "${role.name}"?`)) return;

    this.services.delete(role.id).subscribe({
      next: () => {
        toast.success('Rol eliminado');
        // si era el último de la página, retrocede; cambiar page() ya vuelve a pedir la lista
        if (this.page() > 1 && this.roles.value()?.roles.length === 1) {
          this.page.update((p) => p - 1);
        } else {
          this.roles.reload();
        }
      },
      error: () => toast.error('No se pudo eliminar el rol'),
    });
  }
}
