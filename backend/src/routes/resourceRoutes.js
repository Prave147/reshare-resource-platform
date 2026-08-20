import express from 'express';
import {
  createResource,
  getResources,
  getResourceById,
  updateResource,
  deleteResource,
  getNearbyResources
} from '../controllers/resourceController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.get('/nearby', getNearbyResources);
router.get('/', getResources);
router.get('/:id', getResourceById);

router.post('/', authenticate, authorize('PROVIDER', 'NGO', 'INDIVIDUAL', 'ADMIN'), createResource);
router.put('/:id', authenticate, updateResource);
router.delete('/:id', authenticate, deleteResource);

export default router;
