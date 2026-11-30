import { Routes } from '@angular/router';
import { accesoRoutes } from './acceso/acceso.routes';

export const routes: Routes = [
  { path: 'destinos', loadChildren: () => import('./destinos/destinos.module').then((module) => module.DestinosModule) },
  { path: '', pathMatch: 'full', redirectTo: 'destinos' },
  ...accesoRoutes,
  { path: '**', redirectTo: 'destinos' },
];
