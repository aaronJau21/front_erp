import { Component, computed, inject, input } from '@angular/core';
import { AppIcon, IconName } from '../../../../components/icon/icon';
import { AppNavLink } from '../../../../directives/nav-link/nav-link';
import { AuthServices } from '../../../../../modules/auth/services/authservices';

interface NavItem {
  label: string;
  path: string;
  icon: IconName;
  exact?: boolean;
  permission?: string; // sin esto, lo ve cualquiera
}

@Component({
  selector: 'app-sidebar',
  imports: [AppIcon, AppNavLink],
  templateUrl: './sidebar.html',
  host: { class: 'contents' },
})
export class Sidebar {
  readonly collapsed = input(false);

  private readonly can = inject(AuthServices).can;

  private administration: string = 'administracion';
  private readonly allSections: { title: string; items: NavItem[] }[] = [
    {
      title: 'General',
      items: [{ label: 'Inicio', path: '/', icon: 'dashboard', exact: true }],
    },
    {
      title: 'Administración',
      items: [
        { label: 'Roles', path: `${this.administration}/roles`, icon: 'roles', permission: 'roles.listar' },
        { label: 'Usuarios', path: `${this.administration}/users`, icon: 'user', permission: 'usuarios.listar' },
      ],
    },
  ];

  // Solo los módulos que el usuario puede ver; una sección vacía no se muestra
  protected readonly sections = computed(() =>
    this.allSections
      .map((s) => ({ ...s, items: s.items.filter((i) => !i.permission || this.can(i.permission)) }))
      .filter((s) => s.items.length > 0),
  );
}
