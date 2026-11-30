import { createAction, props } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';

export const cargarDestinos = createAction('[Destinos] Cargar');
export const cargarDestinosCompletado = createAction(
  '[Destinos API] Carga completada',
  props<{ destinos: DestinoViaje[] }>(),
);
export const agregarDestino = createAction('[Destinos] Agregar', props<{ destino: DestinoViaje }>());
export const destinoGuardadoEnApi = createAction(
  '[Destinos API] Destino sincronizado',
  props<{ original: DestinoViaje; guardado: DestinoViaje }>(),
);
export const eliminarDestino = createAction('[Destinos] Eliminar', props<{ destino: DestinoViaje }>());
export const votarAFavor = createAction('[Destinos] Votar a favor', props<{ id: string }>());
export const votarEnContra = createAction('[Destinos] Votar en contra', props<{ id: string }>());
export const reiniciarVotos = createAction('[Destinos] Reiniciar votos');
