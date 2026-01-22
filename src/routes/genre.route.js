import { Router } from 'express';
import { getAll, create, getOne, remove, update } from '../controllers/genre.controller.js';

const router = Router();

router.route('/genres')
    .get(getAll)
    .post(create);

router.route('/genres/:id')
    .get(getOne)
    .put(update)
    .delete(remove);

export default router;