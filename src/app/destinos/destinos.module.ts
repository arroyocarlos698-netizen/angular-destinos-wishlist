import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DestinoViajeComponent } from '../destino-viaje/destino-viaje';
import { DestinoDetalleComponent } from '../destino-detalle/destino-detalle';
import { ListaDestinos } from '../lista-destinos/lista-destinos';
import { destinosRoutes } from './destinos.routes';
import { DestinosLayoutComponent } from './destinos-layout';
import { DESTINOS_CONFIG, DESTINOS_LOGGER, DESTINOS_LOGGER_ALIAS, ConsolaLoggerService } from '../services/destinos.providers';
import { MapComponent, MarkerComponent, PopupComponent } from 'ngx-mapbox-gl';

@NgModule({
  declarations: [DestinosLayoutComponent, ListaDestinos, DestinoViajeComponent, DestinoDetalleComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(destinosRoutes),
    MapComponent, MarkerComponent, PopupComponent,
  ],
  providers: [
    { provide: DESTINOS_CONFIG, useValue: { nombreAplicacion: 'Wish List de destinos', origenDatos: 'API y almacenamiento local' } },
    { provide: DESTINOS_LOGGER, useClass: ConsolaLoggerService },
    { provide: DESTINOS_LOGGER_ALIAS, useExisting: DESTINOS_LOGGER },
  ],
})
export class DestinosModule {}
