# Lista de destinos con Angular

Aplicación de una sola página desarrollada con Angular y TypeScript. Usa Bootstrap 4 para el diseño y permite agregar destinos a una lista reactiva.

## Ejecutar el proyecto

Requiere Node.js y npm.

```bash
npm ci
npm start
```

Abre `http://localhost:4200/` en el navegador. En otra terminal, ejecuta `npm run server` para iniciar la API local en `http://localhost:3000`. Si el servidor API no está activo, la lista conserva el respaldo local. Para generar la compilación de producción:

```bash
npm run build
```

## Pruebas de extremo a extremo con Cypress

En dos terminales, inicia la aplicación (`npm start`) y la API (`npm run server`). Con ambas disponibles, abre Cypress:

```bash
npm run e2e
```

También puedes ejecutar las pruebas en modo headless con `npm run e2e:run`. Los casos comprueban el mapa y su marcador, la carga de destinos, las sugerencias de ciudades y la validación del formulario.

## Pruebas unitarias

Ejecuta `npm test -- --watch=false` para las pruebas de Angular y `npm run test:jasmine` para las pruebas Jasmine de los reductores. El archivo `.circleci/config.yml` configura estos comandos y la compilación para CircleCI; para ejecutarlos allí hay que conectar el repositorio al servicio.

## Contenidos demostrados

- Bootstrap instalado como paquete npm y cargado globalmente desde `angular.json`.
- Componentes Angular con estilos Bootstrap e interpolación de datos de TypeScript.
- Lista de destinos basada en un array y renderizada con `*ngFor` dentro de elementos `<ul>` y `<li>`.
- `@HostBinding` para aplicar clases responsivas al componente de destino.
- Formulario reactivo para agregar destinos y una referencia de plantilla usada por el autocomplete.
- Navegación con rutas Angular y una página de inicio de sesión para practicar la protección de rutas.
- Servicio local de sesión y `CanActivateFn` que redirige al inicio de sesión cuando se intenta abrir el panel protegido.
- Autocomplete con `fromEvent`, `debounceTime(200)`, consulta a la API y un mínimo de tres caracteres.
- Formulario reactivo con `FormBuilder`, validaciones visibles y un validador personalizado configurable.
- Persistencia local de la lista de destinos en `localStorage` con lectura segura del JSON guardado.
- API local en Express con endpoints JSON para listar, agregar y eliminar destinos, e integración Angular mediante `HttpClient`.
- Estado de destinos administrado con NgRx Store, acciones, reducer y selectores.
- NgRx Effects para cargar y guardar destinos en la API, eliminar registros y conservar datos locales cuando la API no está disponible.
- Herramientas NgRx Store DevTools para inspeccionar los cambios de estado durante el desarrollo.
- Votos a favor y en contra por destino, con contadores y reinicio global gestionados mediante acciones y reducer de NgRx.
- Mapa con ngx-mapbox-gl y un marcador que muestra un mensaje al pulsarlo. El mapa usa un estilo y datos abiertos de demostración y el marcador se ubica en 0°, 0°, no en la ubicación real del destino.
- Directiva de seguimiento de clics, contadores reactivos con NgRx y animación en el contador de votos.

El formulario solicita el nombre y la URL de una imagen. La lista inicia con un destino de ejemplo. La pantalla de inicio de sesión es didáctica: acepta cualquier usuario y contraseña no vacíos y no debe usarse como autenticación real.
