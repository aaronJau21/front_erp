import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '../../../../../shared/components/title/title';
import { httpResource } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { IPermissionsReponse, IRolesRequest } from '../../interfaces';
import { environment } from '../../../../../../environments/environment.development';
import { form, minLength, required, FormField, submit } from '@angular/forms/signals';
import { AppButton } from '../../../../../shared/directives/button/button';
import { PermisosRolesServices } from '../../services/permisosRoles';
import { groupPermissions } from '../../utils/groupPermissions';

@Component({
  selector: 'app-create-role',
  imports: [Title, FormField, AppButton],
  templateUrl: './createRole.html',
})
export class CreateRole {
  private readonly rolesService = inject(PermisosRolesServices);
  private readonly router = inject(Router);
  private readonly modelInputs = signal<IRolesRequest>({ name: '', permissions: [] });

  permissions = httpResource<IPermissionsReponse>(() => ({
    url: `${environment.API_URL}/administracion/permisos`,
  }));

  groups = computed(() => groupPermissions(this.permissions.value()?.permissions ?? []));

  public createRoleForm = form(this.modelInputs, (f) => {
    required(f.name, { message: 'El Nombre es obligatorio' });
    minLength(f.name, 5, { message: 'Mínimo 5 caracteres' });
    minLength(f.permissions, 1, { message: 'Elige al menos un permiso' });
  });

  public toggle(name: string, checked: boolean) {
    this.modelInputs.update((m) => ({
      ...m,
      permissions: checked ? [...m.permissions, name] : m.permissions.filter((p) => p !== name),
    }));
  }

  public save(e: Event) {
    e.preventDefault();
    // submit marca todo como touched y solo ejecuta la acción si el form es válido
    submit(this.createRoleForm, async () => {
      await firstValueFrom(this.rolesService.createRole(this.modelInputs()));
      this.router.navigateByUrl('/administracion/roles');
    });
  }
}
