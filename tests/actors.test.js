import request from 'supertest';
import app from '../src/app.js';

let id;

// GetAllActors
test('GET /actors -> Obtener todos los actores', async () => {
  const res = await request(app).get('/api/actors');
  expect(res.status).toBe(200);
  expect(res.body).toBeInstanceOf(Array);
  console.log(res.body);
});

// PostActor
test('POST /actors -> Crear un nuevo actor', async () => {
  const newActor = {
    firstName: 'Leonardo',
    lastName: 'DiCaprio',
    nationality: 'Estadounidense',
    image: 'https://example.com/dicaprio.jpg',
    birthday: '1974-11-11'
  };
  const res = await request(app).post('/api/actors').send(newActor);
  id = res.body.id;
  expect(res.status).toBe(201);
  expect(res.body.firstName).toBe(newActor.firstName);
  expect(res.body.lastName).toBe(newActor.lastName);
  console.log(res.body);
});

// PutActor
test('PUT /actors/:id -> Actualizar un actor', async () => {
  const updateActor = {
    firstName: 'Tom',
    lastName: 'Hanks',
    nationality: 'Estadounidense'
  };
  const res = await request(app).put(`/api/actors/${id}`).send(updateActor);
  expect(res.status).toBe(200);
  expect(res.body.firstName).toBe(updateActor.firstName);
  expect(res.body.lastName).toBe(updateActor.lastName);
  console.log(res.body);
});

// DeleteActor
test('DELETE /actors/:id -> Eliminar un actor', async () => {
  const res = await request(app).delete(`/api/actors/${id}`);
  expect(res.status).toBe(204);
});
