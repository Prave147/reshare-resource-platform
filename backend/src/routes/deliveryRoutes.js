import express from 'express';
import {
  getAvailableTasks,
  acceptTask,
  startPickup,
  confirmPickup,
  confirmDelivery,
  getHistory,
  getEarnings,
  getActiveDelivery
} from '../controllers/deliveryController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate, authorize('DELIVERY_PARTNER', 'ADMIN'));

router.get('/tasks', getAvailableTasks);
router.get('/active', getActiveDelivery);
router.post('/tasks/:id/accept', acceptTask);
router.put('/tasks/:id/pickup-start', startPickup);
router.put('/tasks/:id/pickup-confirm', confirmPickup);
router.put('/tasks/:id/delivery-confirm', confirmDelivery);
router.get('/history', getHistory);
router.get('/earnings', getEarnings);

export default router;
