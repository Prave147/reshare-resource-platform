import express from 'express';
import {
  createRequest,
  getMyRequests,
  getProviderRequests,
  acceptRequest,
  rejectRequest,
  confirmReceipt
} from '../controllers/requestController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', createRequest);
router.get('/my', getMyRequests);
router.get('/provider', getProviderRequests);
router.put('/:id/accept', acceptRequest);
router.put('/:id/reject', rejectRequest);
router.put('/:id/confirm', confirmReceipt);

export default router;
