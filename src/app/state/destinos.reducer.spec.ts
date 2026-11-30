import { DestinoViaje } from '../models/destino-viaje.model';
import { agregarDestino, eliminarDestino, votarAFavor, votarEnContra, reiniciarVotos } from './destinos.actions';
import { destinosReducer } from './destinos.reducer';

describe('reductor de destinos', () => {
  it('agrega, registra votos y elimina sin modificar el estado anterior', () => {
    const destino = new DestinoViaje('Cartagena', 'https://example.com/a.jpg', '1');
    const inicial: DestinoViaje[] = [];
    const agregado = destinosReducer(inicial, agregarDestino({ destino }));
    const positivo = destinosReducer(agregado, votarAFavor({ id: '1' }));
    const negativo = destinosReducer(positivo, votarEnContra({ id: '1' }));
    const reiniciado = destinosReducer(negativo, reiniciarVotos());
    const eliminado = destinosReducer(reiniciado, eliminarDestino({ destino: reiniciado[0] }));
    expect(inicial.length).toBe(0);
    expect(agregado[0].votosFavor).toBe(0);
    expect(positivo[0].votosFavor).toBe(1);
    expect(negativo[0].votosContra).toBe(1);
    expect(reiniciado[0].votosFavor).toBe(0);
    expect(eliminado.length).toBe(0);
  });
});
