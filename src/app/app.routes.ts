import { Routes } from '@angular/router';
import { destinosRoutes } from './destinos/destinos.routes';
import { accesoRoutes } from './acceso/acceso.routes';

export const routes: Routes = [
  ...destinosRoutes,
  ...accesoRoutes,
  { path: '**', redirectTo: 'destinos' },
];
