import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SesionService } from '../services/sesion.service';

@Component({
  standalone: false,
  selector: 'app-panel',
  templateUrl: './panel.html',
})
export class PanelComponent {
  constructor(private readonly sesion: SesionService, private readonly router: Router) {}

  salir(): void {
    this.sesion.cerrar();
    void this.router.navigateByUrl('/login');
  }
}
