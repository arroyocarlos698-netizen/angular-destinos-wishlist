import { createReducer, on } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';
import {
  agregarDestino,
  cargarDestinosCompletado,
  destinoGuardadoEnApi,
  eliminarDestino,
  reiniciarVotos,
  votarAFavor,
  votarEnContra,
} from './destinos.actions';

export const destinosIniciales: DestinoViaje[] = [];

export const destinosReducer = createReducer(
  destinosIniciales,
  on(cargarDestinosCompletado, (_state, { destinos }) =>
    destinos.map((destino) => ({ ...destino, votosFavor: destino.votosFavor ?? 0, votosContra: destino.votosContra ?? 0 })),
  ),
  on(agregarDestino, (state, { destino }) => [...state, destino]),
  on(destinoGuardadoEnApi, (state, { original, guardado }) =>
    state.map((destino) =>
      destino === original
        ? { ...guardado, votosFavor: original.votosFavor, votosContra: original.votosContra }
        : destino,
    ),
  ),
  on(eliminarDestino, (state, { destino }) => state.filter((item) => item !== destino)),
  on(votarAFavor, (state, { id }) =>
    state.map((destino) => (destino.id === id ? { ...destino, votosFavor: destino.votosFavor + 1 } : destino)),
  ),
  on(votarEnContra, (state, { id }) =>
    state.map((destino) => (destino.id === id ? { ...destino, votosContra: destino.votosContra + 1 } : destino)),
  ),
  on(reiniciarVotos, (state) => state.map((destino) => ({ ...destino, votosFavor: 0, votosContra: 0 }))),
);
