describe('Lista de destinos', () => {
  it('abre el mapa y muestra información al seleccionar el marcador', () => {
    cy.visit('/destinos');
    cy.contains('Ver detalles').first().click();
    cy.get('.mapboxgl-marker', { timeout: 20000 }).should('be.visible').click();
    cy.get('.mapboxgl-popup').should('contain.text', 'marcador de ejemplo');
  });
  it('muestra los destinos que carga desde la API', () => {
    cy.intercept('GET', 'http://localhost:3000/api/destinos').as('listarDestinos');
    cy.visit('/destinos');
    cy.wait('@listarDestinos').its('response.statusCode').should('be.oneOf', [200, 304]);
    cy.get('[app-destino-viaje]').should('contain.text', 'Buenos Aires');
  });

  it('muestra sugerencias de ciudades al escribir al menos tres letras', () => {
    cy.intercept({ method: 'GET', pathname: '/api/ciudades', query: { q: 'Cart' } }).as('buscarCiudades');
    cy.visit('/destinos');
    cy.get('#nombre-destino').type('Cart');
    cy.wait('@buscarCiudades').its('response.statusCode').should('eq', 200);
    cy.get('[role="listbox"]').should('contain.text', 'Cartagena');
  });

  it('impide guardar el formulario si faltan los campos obligatorios', () => {
    cy.visit('/destinos');
    cy.get('[app-destino-viaje]').then(($destinos) => {
      const cantidadInicial = $destinos.length;
      cy.get('button[type="submit"]').click();
      cy.get('#error-nombre').should('be.visible').and('contain.text', 'Escribe el nombre');
      cy.get('#error-imagen').should('be.visible').and('contain.text', 'Escribe la dirección');
      cy.get('[app-destino-viaje]').should('have.length', cantidadInicial);
    });
  });
});
