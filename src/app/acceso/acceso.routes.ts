import { Routes } from '@angular/router';
import { LoginComponent } from '../login/login';
import { PanelComponent } from '../panel/panel';
import { sesionGuard } from '../services/sesion.guard';

export const accesoRoutes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'panel', component: PanelComponent, canActivate: [sesionGuard] },
];
