import { Component, inject, OnInit } from '@angular/core';
import { DESTINOS_CONFIG, DESTINOS_LOGGER, DESTINOS_LOGGER_ALIAS } from '../services/destinos.providers';

@Component({
  standalone: false,
  selector: 'app-destinos-layout',
  template: '<nav class="mb-3" aria-label="Navegación de destinos"><a routerLink="./" class="btn btn-sm btn-outline-secondary">Volver a la lista</a><small class="d-block text-muted mt-2">{{ config.nombreAplicacion }} · {{ config.origenDatos }}</small></nav><router-outlet></router-outlet>',
})
export class DestinosLayoutComponent implements OnInit {
  readonly config = inject(DESTINOS_CONFIG);
  private readonly logger = inject(DESTINOS_LOGGER);
  private readonly loggerAlias = inject(DESTINOS_LOGGER_ALIAS);

  ngOnInit(): void {
    this.logger.info(`Módulo iniciado: ${this.config.nombreAplicacion}`);
    if (this.logger !== this.loggerAlias) {
      throw new Error('El alias useExisting debe apuntar al mismo servicio de registro.');
    }
    this.loggerAlias.info('Alias de servicio verificado con useExisting.');
  }
}
