import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((m) => m.About),
    data: { role: ['Admin', 'User', 'ReportViewer'] },
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
    data: { role: ['User'] },
  },
  {
    path: 'userProfile',
    loadComponent: () => import('./user-profile/user-profile').then((m) => m.UserProfile),
    data: { role: ['Admin'] },
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then((m) => m.Profile),
    data: { role: ['Admin'] },
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'events',
    loadComponent: () => import('./events/events').then((m) => m.Events),
  },
];
