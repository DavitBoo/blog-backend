import { Router } from 'express';
import passport from 'passport';
import { getAhora, updateAhora } from '../controllers/ahoraController';
import { revalidate } from '../middlewares/cacheControl';

const router = Router();

router.get('/', revalidate, getAhora); // Public, also used by the dashboard
router.put('/', passport.authenticate('jwt', { session: false }), updateAhora);

export default router;
