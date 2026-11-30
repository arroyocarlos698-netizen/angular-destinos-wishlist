import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';

@Injectable({ providedIn: 'root' })
export class DestinosApiService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/api/destinos';

  listar(): Observable<DestinoViaje[]> {
    return this.http.get<DestinoViaje[]>(this.url);
  }

  buscarCiudades(consulta: string): Observable<string[]> {
    return this.http.get<string[]>('http://localhost:3000/api/ciudades', {
      params: { q: consulta },
    });
  }

  agregar(destino: DestinoViaje): Observable<DestinoViaje> {
    return this.http.post<DestinoViaje>(this.url, destino);
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${encodeURIComponent(id)}`);
  }
}
