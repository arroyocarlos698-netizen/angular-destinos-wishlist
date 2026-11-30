import cors from 'cors';
import express from 'express';
import { randomUUID } from 'node:crypto';

const app = express();
const port = 3000;
const destinos = [
  {
    id: randomUUID(),
    nombre: 'Buenos Aires',
    imagenUrl:
      'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=900&q=80',
  },
];

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

app.get('/api/destinos', (_request, response) => {
  response.json(destinos);
});

app.post('/api/destinos', (request, response) => {
  const { nombre, imagenUrl } = request.body ?? {};
  if (typeof nombre !== 'string' || typeof imagenUrl !== 'string' || !nombre.trim() || !imagenUrl.trim()) {
    return response.status(400).json({ error: 'nombre e imagenUrl son obligatorios.' });
  }

  const destino = { id: randomUUID(), nombre: nombre.trim(), imagenUrl: imagenUrl.trim() };
  destinos.push(destino);
  return response.status(201).json(destino);
});

app.delete('/api/destinos/:id', (request, response) => {
  const index = destinos.findIndex((destino) => destino.id === request.params.id);
  if (index < 0) return response.status(404).json({ error: 'No se encontró el destino.' });
  destinos.splice(index, 1);
  return response.status(204).end();
});

app.listen(port, () => {
  console.log(`API lista en http://localhost:${port}`);
});
