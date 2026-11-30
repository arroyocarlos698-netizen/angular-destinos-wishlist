import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SesionService } from '../services/sesion.service';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  usuario = '';
  clave = '';
  mensaje = '';

  constructor(
    private readonly sesion: SesionService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
  ) {}

  ingresar(): void {
    if (!this.sesion.iniciar(this.usuario, this.clave)) {
      this.mensaje = 'Escribe un usuario y una contraseña para continuar.';
      return;
    }

    const destino = this.route.snapshot.queryParamMap.get('returnUrl') || '/panel';
    void this.router.navigateByUrl(destino);
  }
}
