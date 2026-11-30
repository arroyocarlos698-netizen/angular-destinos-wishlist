import { isDevMode, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { App } from './app';
import { FormularioDestino } from './formulario-destino/formulario-destino';
import { Saludador } from './saludador/saludador';
import { DestinoViajeComponent } from './destino-viaje/destino-viaje';
import { ListaDestinos } from './lista-destinos/lista-destinos';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { LoginComponent } from './login/login';
import { PanelComponent } from './panel/panel';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { destinosReducer } from './state/destinos.reducer';
import { DestinosEffects } from './state/destinos.effects';

@NgModule({
  declarations: [FormularioDestino, App, Saludador, DestinoViajeComponent, ListaDestinos, LoginComponent, PanelComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ destinos: destinosReducer }),
    EffectsModule.forRoot([DestinosEffects]),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() }),
  ],
  bootstrap: [App],
})
export class AppModule {}
