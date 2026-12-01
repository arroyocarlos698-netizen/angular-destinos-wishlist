import '@angular/compiler';
import { DestinoViaje } from '../src/app/models/destino-viaje.model';
import { agregarDestino, eliminarDestino, votarAFavor, votarEnContra, reiniciarVotos, cargarDestinosCompletado } from '../src/app/state/destinos.actions';
import { destinosReducer } from '../src/app/state/destinos.reducer';
import { registrarClic, trackingReducer } from '../src/app/state/tracking.reducer';

describe('Reductores de la aplicación', () => {
  it('administra los destinos y votos sin mutar el estado', () => {
    const item = new DestinoViaje('Cartagena', 'https://example.com/foto.jpg', '1');
    const inicial: DestinoViaje[] = [];
    const agregado = destinosReducer(inicial, agregarDestino({ destino: item }));
    const favor = destinosReducer(agregado, votarAFavor({ id: '1' }));
    const contra = destinosReducer(favor, votarEnContra({ id: '1' }));
    expect(inicial.length).toBe(0);
    expect(agregado[0].votosFavor).toBe(0);
    expect(contra[0].votosFavor).toBe(1);
    expect(contra[0].votosContra).toBe(1);
    expect(destinosReducer(contra, reiniciarVotos())[0].votosContra).toBe(0);
    expect(destinosReducer(agregado, eliminarDestino({ destino: item })).length).toBe(0);
    expect(destinosReducer(inicial, cargarDestinosCompletado({ destinos: [item] })).length).toBe(1);
  });
  it('registra los clics por etiqueta sin mutar los contadores previos', () => {
    const inicial = { destinos: 1 };
    const actualizado = trackingReducer(inicial, registrarClic({ etiqueta: 'destinos' }));
    expect(actualizado['destinos']).toBe(2);
    expect(inicial.destinos).toBe(1);
  });
});
