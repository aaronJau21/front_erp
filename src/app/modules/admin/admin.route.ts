import { Routes } from '@angular/router';
import { permissionGuard } from '../auth/guards/permission-guard';

const adminRoutes: Routes = [
  {
    path: '',
    redirectTo: 'roles',
    pathMatch: 'full',
  },
  {
    path: 'roles',
    canActivate: [permissionGuard('roles.listar')],
    loadComponent: () => import('./role/role').then((m) => m.Role),
  },
  {
    path: 'roles/crear',
    canActivate: [permissionGuard('roles.crear')],
    loadComponent: () => import('./role/pages/createRole/createRole').then((m) => m.CreateRole),
  },
  {
    path: 'roles/:id',
    canActivate: [permissionGuard('roles.editar')],
    loadComponent: () => import('./role/pages/updateRole/updateRole').then((m) => m.UpdateRole),
  },
  // Users
  {
    path: 'users',
    canActivate: [permissionGuard('usuarios.listar')],
    loadComponent: () => import('./user/user').then((m) => m.User),
  },
];

export default adminRoutes;
