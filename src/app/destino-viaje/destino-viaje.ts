import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { DestinoViaje } from '../models/destino-viaje.model';

@Component({
  standalone: false,
  selector: 'li[app-destino-viaje]',
  templateUrl: './destino-viaje.html',
  styleUrl: './destino-viaje.css',
})
export class DestinoViajeComponent {
  @Input({ required: true }) destino!: DestinoViaje;
  @Output() eliminar = new EventEmitter<void>();
  @Output() votoAFavor = new EventEmitter<void>();
  @Output() votoEnContra = new EventEmitter<void>();
  @HostBinding('class') cssClass = 'col-12 col-md-6 col-lg-4 mb-4';
}
