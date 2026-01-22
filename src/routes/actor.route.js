import { Router } from 'express';
import { getAll, create, getOne, remove, update } from '../controllers/actor.controller.js';

const router = Router();

router.route('/actors')
    .get(getAll)
    .post(create);

router.route('/actors/:id')
    .get(getOne)
    .put(update)
    .delete(remove);

export default router;
