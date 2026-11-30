import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly translate = inject(TranslateService);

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
