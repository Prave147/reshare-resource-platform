import express from 'express';
import { getWishlist, addToWishlist, removeFromWishlist } from '../controllers/wishlistController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getWishlist);
router.post('/:resourceId', addToWishlist);
router.delete('/:resourceId', removeFromWishlist);

export default router;
