import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Title } from '../../../../../shared/components/title/title';
import { httpResource } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { IPermissionsReponse, IRoleShowResponse } from '../../interfaces';
import { environment } from '../../../../../../environments/environment.development';
import { groupPermissions } from '../../utils/groupPermissions';

@Component({
  selector: 'app-update-role',
  imports: [Title],
  templateUrl: './updateRole.html',
  styleUrl: './updateRole.css',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class UpdateRole {
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');

  permissions = httpResource<IPermissionsReponse>(() => ({
    url: `${environment.API_URL}/administracion/permisos`,
  }));

  role = httpResource<IRoleShowResponse>(() => ({
    url: `${environment.API_URL}/administracion/role/${this.id}`,
  }));

  groups = computed(() => groupPermissions(this.permissions.value()?.permissions ?? []));

  // nombres de los permisos que tiene el rol, para marcar los checkboxes
  rolePermissions = computed(
    () => new Set(this.role.value()?.role.permissions.map((p) => p.name) ?? []),
  );
}
