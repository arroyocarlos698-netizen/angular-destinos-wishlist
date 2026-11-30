import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { concatLatestFrom } from '@ngrx/operators';
import { Store } from '@ngrx/store';
import { EMPTY, catchError, from, map, mergeMap, of, switchMap, tap } from 'rxjs';
import { DestinosApiService } from '../services/destinos-api.service';
import { DestinosDatabase } from '../services/destinos.database';
import { DestinosStorageService } from '../services/destinos-storage.service';
import {
  agregarDestino,
  cargarDestinos,
  cargarDestinosCompletado,
  destinoGuardadoEnApi,
  eliminarDestino,
  reiniciarVotos,
  votarAFavor,
  votarEnContra,
} from './destinos.actions';
import { seleccionarDestinos } from './destinos.selectors';

@Injectable()
export class DestinosEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store);
  private readonly api = inject(DestinosApiService);
  private readonly storage = inject(DestinosStorageService);
  private readonly database = inject(DestinosDatabase);
  cargar$ = createEffect(() =>
    this.actions$.pipe(
      ofType(cargarDestinos),
      switchMap(() =>
        this.api.listar().pipe(
          switchMap((destinosApi) => from(this.database.destinos.toArray()).pipe(
            map((guardadosDb) => {
            const guardados = guardadosDb.length ? guardadosDb : this.storage.cargar();
            const guardadosPorNombre = new Map(guardados.map((destino) => [destino.nombre.toLocaleLowerCase(), destino]));
            const nombresApi = new Set(destinosApi.map(({ nombre }) => nombre.toLocaleLowerCase()));
            const locales = guardados.filter(({ nombre }) => !nombresApi.has(nombre.toLocaleLowerCase()));
            const destinosConVotos = destinosApi.map((destino) => {
              const guardado = guardadosPorNombre.get(destino.nombre.toLocaleLowerCase());
              return {
                ...destino,
                votosFavor: guardado?.votosFavor ?? 0,
                votosContra: guardado?.votosContra ?? 0,
              };
            });
            return cargarDestinosCompletado({ destinos: [...destinosConVotos, ...locales] });
            }),
          )),
          catchError(() => from(this.database.destinos.toArray()).pipe(
            map((destinos) => cargarDestinosCompletado({ destinos: destinos.length ? destinos : this.storage.cargar() })),
            catchError(() => of(cargarDestinosCompletado({ destinos: this.storage.cargar() }))),
          )),
        ),
      ),
    ),
  );

  agregarEnApi$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(agregarDestino),
        mergeMap(({ destino }) =>
          this.api.agregar(destino).pipe(
            switchMap((guardado) => from(this.database.destinos.put(guardado)).pipe(
              map(() => destinoGuardadoEnApi({ original: destino, guardado })),
            )),
            catchError(() => EMPTY),
          ),
        ),
      ),
  );

  eliminarDeApi$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(eliminarDestino),
        mergeMap(({ destino }) =>
          destino.id ? this.api.eliminar(destino.id).pipe(catchError(() => EMPTY)) : EMPTY,
        ),
      ),
    { dispatch: false },
  );

  guardarLocal$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(cargarDestinosCompletado, agregarDestino, destinoGuardadoEnApi, eliminarDestino, votarAFavor, votarEnContra, reiniciarVotos),
        concatLatestFrom(() => this.store.select(seleccionarDestinos)),
        tap(([, destinos]) => this.storage.guardar(destinos)),
      ),
    { dispatch: false },
  );

}
