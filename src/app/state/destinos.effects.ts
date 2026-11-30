import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { concatLatestFrom } from '@ngrx/operators';
import { Store } from '@ngrx/store';
import { EMPTY, catchError, map, mergeMap, of, switchMap, tap } from 'rxjs';
import { DestinosApiService } from '../services/destinos-api.service';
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
  cargar$ = createEffect(() =>
    this.actions$.pipe(
      ofType(cargarDestinos),
      switchMap(() =>
        this.api.listar().pipe(
          catchError(() => of(this.storage.cargar())),
          map((destinosApi) => {
            const guardados = this.storage.cargar();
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
            map((guardado) => destinoGuardadoEnApi({ original: destino, guardado })),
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

  constructor(
    private readonly actions$: Actions,
    private readonly store: Store,
    private readonly api: DestinosApiService,
    private readonly storage: DestinosStorageService,
  ) {}
}
