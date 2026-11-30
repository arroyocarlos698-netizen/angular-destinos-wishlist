import Dexie, { Table } from 'dexie';
import { Injectable } from '@angular/core';
import { DestinoViaje } from '../models/destino-viaje.model';

@Injectable({ providedIn: 'root' })
export class DestinosDatabase extends Dexie {
  destinos!: Table<DestinoViaje, string>;

  constructor() {
    super('destinos-wishlist');
    this.version(1).stores({ destinos: 'id, nombre' });
  }
}
