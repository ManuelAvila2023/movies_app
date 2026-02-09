import request from 'supertest';
import app from '../src/app.js';

let id;

// GetAllDirectors
test('GET /directors -> Obtener todos los directores', async () => {
  const res = await request(app).get('/api/directors');
  expect(res.status).toBe(200);
  expect(res.body).toBeInstanceOf(Array);
  console.log(res.body);
});

// PostDirector
test('POST /directors -> Crear un nuevo director', async () => {
  const newDirector = {
    firstName: 'Christopher',
    lastName: 'Nolan',
    nationality: 'Britanico',
    image: 'https://example.com/nolan.jpg',
    birthday: '1970-07-30'
  };
  const res = await request(app).post('/api/directors').send(newDirector);
  id = res.body.id;
  expect(res.status).toBe(201);
  expect(res.body.firstName).toBe(newDirector.firstName);
  expect(res.body.lastName).toBe(newDirector.lastName);
  console.log(res.body);
});

// PutDirector
test('PUT /directors/:id -> Actualizar un director', async () => {
  const updateDirector = {
    firstName: 'Steven',
    lastName: 'Spielberg',
    nationality: 'Estadounidense'
  };
  const res = await request(app).put(`/api/directors/${id}`).send(updateDirector);
  expect(res.status).toBe(200);
  expect(res.body.firstName).toBe(updateDirector.firstName);
  expect(res.body.lastName).toBe(updateDirector.lastName);
  console.log(res.body);
});

// DeleteDirector
test('DELETE /directors/:id -> Eliminar un director', async () => {
  const res = await request(app).delete(`/api/directors/${id}`);
  expect(res.status).toBe(204);
});
