import { InjectionToken } from '@angular/core';

export interface DestinosConfig {
  nombreAplicacion: string;
  origenDatos: string;
}

export const DESTINOS_CONFIG = new InjectionToken<DestinosConfig>('DESTINOS_CONFIG');

export interface AppLogger {
  info(mensaje: string): void;
}

export const DESTINOS_LOGGER = new InjectionToken<AppLogger>('DESTINOS_LOGGER');
export const DESTINOS_LOGGER_ALIAS = new InjectionToken<AppLogger>('DESTINOS_LOGGER_ALIAS');

export class ConsolaLoggerService implements AppLogger {
  info(mensaje: string): void {
    console.info(`[Destinos] ${mensaje}`);
  }
}
