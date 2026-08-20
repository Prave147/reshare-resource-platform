import express from 'express';
import {
  getDashboardStats,
  getUsers,
  updateUserStatus,
  verifyUser,
  getAdminResources,
  updateResourceStatus,
  getAdminRequests,
  getAdminDeliveries,
  getAdminReports,
  updateReportStatus,
  createReport,
  getAuditLogs
} from '../controllers/adminController.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Reporting can be created by any authenticated user
router.post('/reports', authenticate, createReport);

// All other admin operations require ADMIN role
router.use(authenticate, authorize('ADMIN'));

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/status', updateUserStatus);
router.put('/users/:id/verify', verifyUser);

router.get('/resources', getAdminResources);
router.put('/resources/:id/status', updateResourceStatus);

router.get('/requests', getAdminRequests);
router.get('/deliveries', getAdminDeliveries);

router.get('/reports', getAdminReports);
router.put('/reports/:id', updateReportStatus);

router.get('/audit-logs', getAuditLogs);

export default router;
