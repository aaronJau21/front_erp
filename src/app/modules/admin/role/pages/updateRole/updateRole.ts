import { Component, computed, inject, linkedSignal } from '@angular/core';
import { Title } from '../../../../../shared/components/title/title';
import { httpResource } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { IRoleShowResponse, IRolesRequest } from '../../interfaces';
import { environment } from '../../../../../../environments/environment.development';
import { form, minLength, required, FormField, submit } from '@angular/forms/signals';
import { AppButton } from '../../../../../shared/directives/button/button';
import { PermisosRolesServices } from '../../services/permisosRoles';
import { groupPermissions } from '../../utils/groupPermissions';
import { PermissionStore } from '../../store/permissionStore';

@Component({
  selector: 'app-update-role',
  imports: [Title, FormField, AppButton],
  templateUrl: './updateRole.html',
})
export class UpdateRole {
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));
  private readonly rolesService = inject(PermisosRolesServices);
  private readonly router = inject(Router);

  permissions = inject(PermissionStore).permissions;

  role = httpResource<IRoleShowResponse>(() => ({
    url: `${environment.API_URL}/administracion/role/${this.id}`,
  }));

  // value() lanza una excepción si el recurso está en error; hasValue() lo evita
  groups = computed(() =>
    groupPermissions(this.permissions.hasValue() ? this.permissions.value().permissions : []),
  );

  // se rellena con el rol cuando llega del API, y luego el form lo edita
  private readonly modelInputs = linkedSignal<IRolesRequest>(() => {
    const role = this.role.hasValue() ? this.role.value().role : undefined;
    return { name: role?.name ?? '', permissions: role?.permissions.map((p) => p.name) ?? [] };
  });

  public updateRoleForm = form(this.modelInputs, (f) => {
    required(f.name, { message: 'El Nombre es obligatorio' });
    minLength(f.name, 5, { message: 'Mínimo 5 caracteres' });
    minLength(f.permissions, 1, { message: 'Elige al menos un permiso' });
  });

  constructor() {
    // el store conserva el error entre navegaciones: reintenta al volver a entrar
    if (this.permissions.error()) this.permissions.reload();
  }

  public toggle(name: string, checked: boolean) {
    this.modelInputs.update((m) => ({
      ...m,
      permissions: checked ? [...m.permissions, name] : m.permissions.filter((p) => p !== name),
    }));
  }

  public save(e: Event) {
    e.preventDefault();
    submit(this.updateRoleForm, async () => {
      try {
        await firstValueFrom(this.rolesService.update(this.modelInputs(), this.id));
        this.router.navigateByUrl('/administracion/roles');
      } catch {
        toast.error('No se pudo actualizar el rol');
      }
    });
  }
}
