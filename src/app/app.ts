import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import { ConteosActividad } from './state/tracking.reducer';

@Component({
  standalone: false,
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly translate = inject(TranslateService);
  private readonly store = inject(Store<{ actividad: ConteosActividad }>);
  readonly actividad$ = this.store.select('actividad');

  constructor() {
    this.translate.addLangs(['es', 'en']);
    this.translate.setFallbackLang('es');
    this.translate.use('es').subscribe();
  }

  cambiarIdioma(event: Event): void {
    const idioma = (event.target as HTMLSelectElement).value;
    this.translate.use(idioma).subscribe();
  }
}
