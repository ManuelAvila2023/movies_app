import request from 'supertest';
import app from '../src/app.js';

let id;

// GetAllGenres
test('GET /genres -> Obtener todos los géneros', async () => {
  const res = await request(app).get('/api/genres');
  expect(res.status).toBe(200);
  expect(res.body).toBeInstanceOf(Array);
  console.log(res.body);
});

// PostGenre
test('POST /genres -> Crear un nuevo género', async () => {
  const newGenre = { name: 'Ranchera' };
  const res = await request(app).post('/api/genres').send(newGenre);
  id = res.body.id;
  expect(res.status).toBe(201);
  expect(res.body.name).toBe(newGenre.name);
  console.log(res.body);
});

// PutGenre
test('PUT /genres -> Actualizar un género', async () => {
  const updateGenre = { name: 'Reggaeton' };
  const res = await request(app).put(`/api/genres/${id}`).send(updateGenre);
  expect(res.status).toBe(200);
  expect(res.body.name).toBe(updateGenre.name);
  console.log(res.body);
});

// DeleteGenre
test('DELETE /genres -> Eliminar un género', async () => {
  const res = await request(app).delete(`/api/genres/${id}`);
  expect(res.status).toBe(204);
});