import api from './api';

export const deliveryService = {
  getAvailableTasks: () => api.get('/delivery/tasks'),
  getActiveDelivery: () => api.get('/delivery/active'),
  acceptTask: (id) => api.post(`/delivery/tasks/${id}/accept`),
  startPickup: (id) => api.put(`/delivery/tasks/${id}/pickup-start`),
  confirmPickup: (id, otp) => api.put(`/delivery/tasks/${id}/pickup-confirm`, { otp }),
  confirmDelivery: (id, otp) => api.put(`/delivery/tasks/${id}/delivery-confirm`, { otp }),
  getHistory: () => api.get('/delivery/history'),
  getEarnings: () => api.get('/delivery/earnings')
};
