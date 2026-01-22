import { Router } from 'express';
import { getAll, create, getOne, remove, update } from '../controllers/director.controller.js';

const router = Router();

router.route('/directors')
    .get(getAll)
    .post(create);

router.route('/directors/:id')
    .get(getOne)
    .put(update)
    .delete(remove);

export default router;
