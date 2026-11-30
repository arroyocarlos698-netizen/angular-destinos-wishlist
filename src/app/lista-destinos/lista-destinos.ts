import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';
import { agregarDestino, cargarDestinos, eliminarDestino, reiniciarVotos, votarAFavor as votarAFavorAction, votarEnContra as votarEnContraAction } from '../state/destinos.actions';
import { seleccionarDestinos } from '../state/destinos.selectors';

@Component({ standalone: false, selector: 'app-lista-destinos', templateUrl: './lista-destinos.html', styleUrl: './lista-destinos.css' })
export class ListaDestinos implements OnInit {
  private readonly store = inject(Store);
  destinos$: Observable<DestinoViaje[]> = this.store.select(seleccionarDestinos);
  ngOnInit(): void { this.store.dispatch(cargarDestinos()); }
  agregar(destino: DestinoViaje): void { this.store.dispatch(agregarDestino({ destino })); }
  eliminar(destino: DestinoViaje): void {
    this.store.dispatch(eliminarDestino({ destino }));
  }

  votarAFavor(destino: DestinoViaje): void {
    if (destino.id) this.store.dispatch(votarAFavorAction({ id: destino.id }));
  }

  votarEnContra(destino: DestinoViaje): void {
    if (destino.id) this.store.dispatch(votarEnContraAction({ id: destino.id }));
  }

  reiniciarContadores(): void {
    this.store.dispatch(reiniciarVotos());
  }
}
