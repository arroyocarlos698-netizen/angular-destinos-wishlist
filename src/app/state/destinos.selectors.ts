import { createFeatureSelector } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';

export const seleccionarDestinos = createFeatureSelector<DestinoViaje[]>('destinos');
