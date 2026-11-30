import { createAction, createReducer, on, props } from '@ngrx/store';
export const registrarClic = createAction('[Actividad] Registrar clic', props<{ etiqueta: string }>());
export type ConteosActividad = Record<string, number>;
export const trackingReducer = createReducer<ConteosActividad>({}, on(registrarClic, (state, { etiqueta }) => ({ ...state, [etiqueta]: (state[etiqueta] ?? 0) + 1 })));
