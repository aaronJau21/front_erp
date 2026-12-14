import { Routes } from '@angular/router';
import { Role } from './role/role';

const adminRoutes: Routes = [
  {
    path: 'roles',
    component: Role,
  },
  {
    path: '',
    redirectTo: 'roles',
    pathMatch: 'full',
  },
];

export default adminRoutes;
