import request from 'supertest';
import app from '../src/app.js';

let movieId;
let actorId;
let directorId;
let genreId;

// Crear datos auxiliares antes de los tests
beforeAll(async () => {
  // Crear actor para asociar
  const actorRes = await request(app).post('/api/actors').send({
    firstName: 'Christian',
    lastName: 'Bale',
    nationality: 'Britanico'
  });
  actorId = actorRes.body.id;

  // Crear director para asociar
  const directorRes = await request(app).post('/api/directors').send({
    firstName: 'Christopher',
    lastName: 'Nolan',
    nationality: 'Britanico'
  });
  directorId = directorRes.body.id;

  // Crear genero para asociar
  const genreRes = await request(app).post('/api/genres').send({
    name: 'Accion'
  });
  genreId = genreRes.body.id;
});

// Limpiar datos auxiliares despues de los tests
afterAll(async () => {
  await request(app).delete(`/api/actors/${actorId}`);
  await request(app).delete(`/api/directors/${directorId}`);
  await request(app).delete(`/api/genres/${genreId}`);
});

// GetAllMovies
test('GET /movies -> Obtener todas las peliculas', async () => {
  const res = await request(app).get('/api/movies');
  expect(res.status).toBe(200);
  expect(res.body).toBeInstanceOf(Array);
  console.log(res.body);
});

// PostMovie
test('POST /movies -> Crear una nueva pelicula', async () => {
  const newMovie = {
    name: 'Inception',
    image: 'https://example.com/inception.jpg',
    synopsis: 'Un ladron que roba secretos corporativos a traves del uso de la tecnologia de compartir suenos.',
    releaseYear: 2010
  };
  const res = await request(app).post('/api/movies').send(newMovie);
  movieId = res.body.id;
  expect(res.status).toBe(201);
  expect(res.body.name).toBe(newMovie.name);
  expect(res.body.releaseYear).toBe(newMovie.releaseYear);
  console.log(res.body);
});

// PutMovie
test('PUT /movies/:id -> Actualizar una pelicula', async () => {
  const updateMovie = {
    name: 'The Dark Knight',
    synopsis: 'Batman enfrenta al Joker en Gotham City.',
    releaseYear: 2008
  };
  const res = await request(app).put(`/api/movies/${movieId}`).send(updateMovie);
  expect(res.status).toBe(200);
  expect(res.body.name).toBe(updateMovie.name);
  expect(res.body.releaseYear).toBe(updateMovie.releaseYear);
  console.log(res.body);
});

// SetActors
test('POST /movies/:id/actors -> Asignar actores a una pelicula', async () => {
  const res = await request(app)
    .post(`/api/movies/${movieId}/actors`)
    .send([actorId]);
  expect(res.status).toBe(200);
  expect(res.body).toBeInstanceOf(Array);
  expect(res.body.length).toBeGreaterThan(0);
  console.log(res.body);
});

// SetDirectors
test('POST /movies/:id/directors -> Asignar directores a una pelicula', async () => {
  const res = await request(app)
    .post(`/api/movies/${movieId}/directors`)
    .send([directorId]);
  expect(res.status).toBe(200);
  expect(res.body).toBeInstanceOf(Array);
  expect(res.body.length).toBeGreaterThan(0);
  console.log(res.body);
});

// SetGenres
test('POST /movies/:id/genres -> Asignar generos a una pelicula', async () => {
  const res = await request(app)
    .post(`/api/movies/${movieId}/genres`)
    .send([genreId]);
  expect(res.status).toBe(200);
  expect(res.body).toBeInstanceOf(Array);
  expect(res.body.length).toBeGreaterThan(0);
  console.log(res.body);
});

// DeleteMovie
test('DELETE /movies/:id -> Eliminar una pelicula', async () => {
  const res = await request(app).delete(`/api/movies/${movieId}`);
  expect(res.status).toBe(204);
});
