import { registrarClic, trackingReducer } from './tracking.reducer';
describe('reductor de actividad', () => {
  it('cuenta los clics sin modificar el estado anterior', () => {
    const inicial = { destinos: 1 };
    const resultado = trackingReducer(inicial, registrarClic({ etiqueta: 'destinos' }));
    expect(resultado['destinos']).toBe(2);
    expect(inicial.destinos).toBe(1);
  });
});
