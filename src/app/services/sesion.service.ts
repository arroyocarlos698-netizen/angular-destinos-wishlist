import { Injectable } from '@angular/core';

const CLAVE_SESION = 'angular-destinos-sesion';

@Injectable({ providedIn: 'root' })
export class SesionService {
  get estaActiva(): boolean {
    return sessionStorage.getItem(CLAVE_SESION) === 'activa';
  }

  iniciar(usuario: string, clave: string): boolean {
    if (!usuario.trim() || !clave.trim()) return false;
    sessionStorage.setItem(CLAVE_SESION, 'activa');
    return true;
  }

  cerrar(): void {
    sessionStorage.removeItem(CLAVE_SESION);
  }
}
