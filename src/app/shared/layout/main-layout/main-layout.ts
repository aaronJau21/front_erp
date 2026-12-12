import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AppIcon, IconName } from '../../components/icon/icon';
import { AppNavLink } from '../../directives/nav-link/nav-link';

interface NavItem {
  label: string;
  path: string;
  icon: IconName;
  exact?: boolean;
}

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, AppIcon, AppNavLink],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class MainLayout {
  private readonly router = inject(Router);

  protected readonly collapsed = signal(false);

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

  protected logout() {
    this.router.navigateByUrl('/auth/login');
  }
}
