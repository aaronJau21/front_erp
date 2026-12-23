import { Component, input } from '@angular/core';
import { AppIcon, IconName } from '../../../../components/icon/icon';
import { AppNavLink } from '../../../../directives/nav-link/nav-link';

interface NavItem {
  label: string;
  path: string;
  icon: IconName;
  exact?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [AppIcon, AppNavLink],
  templateUrl: './sidebar.html',
  host: { class: 'contents' },
})
export class Sidebar {
  readonly collapsed = input(false);

  // ponytail: módulos fijos; pásalos a un servicio cuando dependan de los permisos del usuario
  private administration: string = 'administracion';
  protected readonly sections: { title: string; items: NavItem[] }[] = [
    {
      title: 'General',
      items: [{ label: 'Inicio', path: '/', icon: 'dashboard', exact: true }],
    },
    {
      title: 'Administración',
      items: [
        { label: 'Roles', path: `${this.administration}/roles`, icon: 'roles' },
        { label: 'Usuarios', path: `${this.administration}/users`, icon: 'user' },
      ],
    },
  ];
}
