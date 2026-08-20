import api from './api';

export const adminService = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (id, isActive) => api.put(`/admin/users/${id}/status`, { isActive }),
  verifyUser: (id, status, adminNotes) => api.put(`/admin/users/${id}/verify`, { status, adminNotes }),
  getResources: () => api.get('/admin/resources'),
  updateResourceStatus: (id, statusData) => api.put(`/admin/resources/${id}/status`, statusData),
  getRequests: () => api.get('/admin/requests'),
  getDeliveries: () => api.get('/admin/deliveries'),
  getReports: () => api.get('/admin/reports'),
  updateReportStatus: (id, reportData) => api.put(`/admin/reports/${id}`, reportData),
  createReport: (reportData) => api.post('/admin/reports', reportData),
  getAuditLogs: () => api.get('/admin/audit-logs')
};
