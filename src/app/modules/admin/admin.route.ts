import { Routes } from '@angular/router';

const adminRoutes: Routes = [
  {
    path: '',
    redirectTo: 'roles',
    pathMatch: 'full',
  },
  {
    path: 'roles',
    loadComponent: () => import('./role/role').then((m) => m.Role),
  },
  {
    path: 'roles/crear',
    loadComponent: () => import('./role/pages/createRole/createRole').then((m) => m.CreateRole),
  },
  {
    path: 'roles/:id',
    loadComponent: () => import('./role/pages/updateRole/updateRole').then((m) => m.UpdateRole),
  },
  // Users
  {
    path: 'users',
    loadComponent: () => import('./user/user').then((m) => m.User),
  },
];

export default adminRoutes;
