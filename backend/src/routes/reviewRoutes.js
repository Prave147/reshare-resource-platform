import express from 'express';
import { createReview, getResourceReviews } from '../controllers/reviewController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.get('/:resourceId', getResourceReviews);
router.post('/', authenticate, createReview);

export default router;
