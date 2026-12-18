import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '../../../../../shared/components/title/title';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { IRolesRequest } from '../../interfaces';
import { form, minLength, required, FormField, submit } from '@angular/forms/signals';
import { AppButton } from '../../../../../shared/directives/button/button';
import { PermisosRolesServices } from '../../services/permisosRoles';
import { groupPermissions } from '../../utils/groupPermissions';
import { PermissionStore } from '../../store/permissionStore';

@Component({
  selector: 'app-create-role',
  imports: [Title, FormField, AppButton],
  templateUrl: './createRole.html',
})
export class CreateRole {
  private readonly rolesService = inject(PermisosRolesServices);
  private readonly router = inject(Router);
  private readonly modelInputs = signal<IRolesRequest>({ name: '', permissions: [] });

  permissions = inject(PermissionStore).permissions;

  // value() lanza una excepción si el recurso está en error; hasValue() lo evita
  groups = computed(() =>
    groupPermissions(this.permissions.hasValue() ? this.permissions.value().permissions : []),
  );

  public createRoleForm = form(this.modelInputs, (f) => {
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
    // submit marca todo como touched y solo ejecuta la acción si el form es válido
    submit(this.createRoleForm, async () => {
      try {
        await firstValueFrom(this.rolesService.createRole(this.modelInputs()));
        this.router.navigateByUrl('/administracion/roles');
      } catch {
        toast.error('No se pudo crear el rol');
      }
    });
  }
}
