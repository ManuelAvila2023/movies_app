import { Router } from 'express';
import genreRoutes from './genre.route.js';
import actorRoutes from './actor.route.js';
import directorRoutes from './director.route.js';
import movieRoutes from './movie.route.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API de Películas' });
});

router.use('/api', genreRoutes);
router.use('/api', actorRoutes);
router.use('/api', directorRoutes);
router.use('/api', movieRoutes);

export default router;
