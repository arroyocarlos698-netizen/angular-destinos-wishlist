import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, Observable, switchMap } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';
import { seleccionarDestinos } from '../state/destinos.selectors';
import { StyleSpecification } from 'maplibre-gl';

@Component({
  standalone: false,
  selector: 'app-destino-detalle',
  templateUrl: './destino-detalle.html',
  styleUrl: './destino-detalle.css',
})
export class DestinoDetalleComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  readonly center: [number, number] = [0, 15];
  readonly mapStyle: StyleSpecification = {
    version: 8,
    sources: {
      world: {
        type: 'geojson',
        data: 'https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json',
      },
    },
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: { 'background-color': '#eaf2f8' },
      },
      {
        id: 'countries',
        type: 'fill',
        source: 'world',
        paint: {
          'fill-color': '#6F788A',
          'fill-outline-color': '#ffffff',
        },
      },
    ],
  };

  destino$: Observable<DestinoViaje | undefined> = this.route.paramMap.pipe(
    map((params) => params.get('id')),
    switchMap((id) => this.store.select(seleccionarDestinos).pipe(
      map((destinos) => destinos.find((destino) => destino.id === id)),
    )),
  );
}
