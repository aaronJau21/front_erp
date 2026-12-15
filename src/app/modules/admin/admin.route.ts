import { Routes } from '@angular/router';
import { Role } from './role/role';
import { CreateRole } from './role/pages/createRole/createRole';

const adminRoutes: Routes = [
  {
    path: 'roles',
    component: Role,
  },
  {
    path: 'roles/crear',
    component: CreateRole,
  },
  {
    path: '',
    redirectTo: 'roles',
    pathMatch: 'full',
  },
];

export default adminRoutes;
