import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SesionService } from './sesion.service';

export const sesionGuard: CanActivateFn = (_route, state) => {
  const sesion = inject(SesionService);
  const router = inject(Router);

  return sesion.estaActiva
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
