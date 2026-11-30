import { TestBed } from '@angular/core/testing';
import { Actions } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { Subject, firstValueFrom, of } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';
import { DestinosApiService } from '../services/destinos-api.service';
import { DestinosDatabase } from '../services/destinos.database';
import { DestinosStorageService } from '../services/destinos-storage.service';
import { agregarDestino, destinoGuardadoEnApi } from './destinos.actions';
import { DestinosEffects } from './destinos.effects';
import { destinosReducer } from './destinos.reducer';

describe('Sincronización de destinos', () => {
  it('guarda la respuesta de la API en Dexie y actualiza el estado', async () => {
    const actions = new Subject<ReturnType<typeof agregarDestino>>();
    const original = new DestinoViaje('Cartagena', 'https://example.com/foto.jpg');
    const guardado = new DestinoViaje(original.nombre, original.imagenUrl, 'id-servidor');
    const escritos: DestinoViaje[] = [];
    TestBed.configureTestingModule({ providers: [
      DestinosEffects,
      { provide: Actions, useValue: new Actions(actions) },
      { provide: Store, useValue: { select: () => of([]) } },
      { provide: DestinosApiService, useValue: { agregar: () => of(guardado) } },
      { provide: DestinosStorageService, useValue: {} },
      { provide: DestinosDatabase, useValue: { destinos: { put: async (item: DestinoViaje) => { escritos.push(item); } } } },
    ] });
    const effects = TestBed.inject(DestinosEffects);
    const resultado = firstValueFrom(effects.agregarEnApi$);
    actions.next(agregarDestino({ destino: original }));
    const accion = await resultado;
    expect(escritos).toEqual([guardado]);
    expect(accion).toEqual(destinoGuardadoEnApi({ original, guardado }));
    const estado = destinosReducer([original], accion);
    expect(estado[0].id).toBe('id-servidor');
  });
});
