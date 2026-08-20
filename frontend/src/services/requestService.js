import api from './api';

export const requestService = {
  createRequest: (requestData) => api.post('/requests', requestData),
  getMyRequests: () => api.get('/requests/my'),
  getProviderRequests: () => api.get('/requests/provider'),
  acceptRequest: (id) => api.put(`/requests/${id}/accept`),
  rejectRequest: (id) => api.put(`/requests/${id}/reject`),
  confirmReceipt: (id) => api.put(`/requests/${id}/confirm`)
};
