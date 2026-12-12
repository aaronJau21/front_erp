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
  protected readonly sections: { title: string; items: NavItem[] }[] = [
    {
      title: 'General',
      items: [
        { label: 'Inicio', path: '/', icon: 'dashboard', exact: true },
        { label: 'Reportes', path: '/reportes', icon: 'reports' },
      ],
    },
    {
      title: 'Operaciones',
      items: [
        { label: 'Ventas', path: '/ventas', icon: 'sales' },
        { label: 'Compras', path: '/compras', icon: 'purchases' },
        { label: 'Inventario', path: '/inventario', icon: 'inventory' },
      ],
    },
    {
      title: 'Gestión',
      items: [
        { label: 'Clientes', path: '/clientes', icon: 'customers' },
        { label: 'Finanzas', path: '/finanzas', icon: 'finance' },
        { label: 'Recursos humanos', path: '/rrhh', icon: 'hr' },
      ],
    },
  ];
}
