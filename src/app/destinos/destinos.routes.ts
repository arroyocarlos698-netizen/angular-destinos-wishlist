import { Routes } from '@angular/router';
import { DestinosLayoutComponent } from './destinos-layout';
import { ListaDestinos } from '../lista-destinos/lista-destinos';
import { DestinoDetalleComponent } from '../destino-detalle/destino-detalle';

export const destinosRoutes: Routes = [
  {
    path: '',
    component: DestinosLayoutComponent,
    children: [
      { path: '', component: ListaDestinos },
      { path: ':id', component: DestinoDetalleComponent },
    ],
  },
];
