import { Routes } from '@angular/router';
import { Auth } from './shared/layout/auth/auth';
import { MainLayout } from './shared/layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: 'auth',
    component: Auth,
    children: [
      {
        path: 'login',
        loadComponent: () => import('./modules/auth/login/login'),
      },
    ],
  },
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./modules/home/home'),
      },
    ],
  },
];
