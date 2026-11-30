import { Routes } from '@angular/router';
import { ListaDestinos } from '../lista-destinos/lista-destinos';

export const destinosRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'destinos' },
  { path: 'destinos', component: ListaDestinos },
];
