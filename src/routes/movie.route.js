import { Router } from 'express';
import { getAll, create, getOne, remove, update, setGenres, setActors, setDirectors } from '../controllers/movie.controller.js';

const router = Router();

router.route('/movies')
    .get(getAll)
    .post(create);

router.route('/movies/:id')
    .get(getOne)
    .put(update)
    .delete(remove);

router.post('/movies/:id/genres', setGenres);
router.post('/movies/:id/actors', setActors);
router.post('/movies/:id/directors', setDirectors);

export default router;
