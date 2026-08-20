import express from 'express';
import {
  createNeed,
  getNeeds,
  getNeedById,
  updateNeed,
  deleteNeed
} from '../controllers/needController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', getNeeds);
router.get('/:id', getNeedById);
router.post('/', authenticate, authorize('NGO', 'ADMIN'), createNeed);
router.put('/:id', authenticate, updateNeed);
router.delete('/:id', authenticate, deleteNeed);

export default router;
