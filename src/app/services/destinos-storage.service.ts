import { Injectable } from '@angular/core';
import { DestinoViaje } from '../models/destino-viaje.model';

const CLAVE_DESTINOS = 'angular-destinos-lista';

@Injectable({ providedIn: 'root' })
export class DestinosStorageService {
  cargar(): DestinoViaje[] {
    try {
      const contenido = localStorage.getItem(CLAVE_DESTINOS);
      if (!contenido) return [];
      const datos: unknown = JSON.parse(contenido);
      if (!Array.isArray(datos)) return [];

      return datos
        .filter(
          (dato): dato is { nombre: string; imagenUrl: string; id?: string; votosFavor?: number; votosContra?: number } =>
            typeof dato === 'object' &&
            dato !== null &&
            'nombre' in dato &&
            'imagenUrl' in dato &&
            typeof dato.nombre === 'string' &&
            typeof dato.imagenUrl === 'string' &&
            (!('id' in dato) || typeof dato.id === 'string') &&
            (!('votosFavor' in dato) || typeof dato.votosFavor === 'number') &&
            (!('votosContra' in dato) || typeof dato.votosContra === 'number'),
        )
        .map((dato) => new DestinoViaje(dato.nombre, dato.imagenUrl, dato.id, dato.votosFavor ?? 0, dato.votosContra ?? 0));
    } catch {
      return [];
    }
  }

  guardar(destinos: DestinoViaje[]): void {
    localStorage.setItem(
      CLAVE_DESTINOS,
      JSON.stringify(destinos.map(({ nombre, imagenUrl, id, votosFavor, votosContra }) => ({ nombre, imagenUrl, id, votosFavor, votosContra }))),
    );
  }
}
