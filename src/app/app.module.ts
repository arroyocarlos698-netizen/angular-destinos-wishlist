import { isDevMode, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AsyncPipe } from '@angular/common';
import { TrackingDirective } from './tracking.directive';
import { trackingReducer } from './state/tracking.reducer';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { App } from './app';
import { Saludador } from './saludador/saludador';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { LoginComponent } from './login/login';
import { PanelComponent } from './panel/panel';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { destinosReducer } from './state/destinos.reducer';
import { DestinosEffects } from './state/destinos.effects';
import { TranslatePipe, TranslateService, TranslateLoader, TranslationObject, provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { provideMaplibreWorker } from '@maplibre/ngx-maplibre-gl/config';

@Injectable({ providedIn: 'root' })
export class ApiTranslationLoader extends TranslateLoader {
  constructor(private readonly http: HttpClient) { super(); }

  getTranslation(lang: string): Observable<TranslationObject> {
    return this.http.get<TranslationObject>(`http://localhost:3000/api/translations/${lang}`);
  }
}

@NgModule({
  declarations: [App, Saludador, LoginComponent, PanelComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ destinos: destinosReducer, actividad: trackingReducer }),
    EffectsModule.forRoot([DestinosEffects]),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() }),
    TranslatePipe,
    AsyncPipe,
    TrackingDirective,
  ],
  providers: [
    ...provideTranslateService({ loader: provideTranslateLoader(ApiTranslationLoader), fallbackLang: 'es', lang: 'es' }),
    provideMaplibreWorker('maplibre-gl-worker.mjs'),
  ],
  bootstrap: [App],
})
export class AppModule {}
