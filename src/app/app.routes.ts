import { Routes } from '@angular/router';
import { Auth } from './shared/layout/auth/auth';
import { MainLayout } from './shared/layout/main-layout/main-layout';
import { authGuard } from './modules/auth/guards/auth-guard';
import { unAuthGuard } from './modules/auth/guards/unAuth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    component: Auth,
    canActivate: [unAuthGuard],
    children: [
      {
        path: 'login',
        loadComponent: () => import('./modules/auth/login/login'),
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
  {
    path: '',
    canActivate: [authGuard],
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./modules/home/home'),
      },
      {
        path: 'administracion',
        loadChildren: () => import('./modules/admin/admin.route'),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
