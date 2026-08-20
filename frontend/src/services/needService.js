import api from './api';

export const needService = {
  getNeeds: (params) => api.get('/needs', { params }),
  getNeedById: (id) => api.get(`/needs/${id}`),
  createNeed: (needData) => api.post('/needs', needData),
  updateNeed: (id, needData) => api.put(`/needs/${id}`, needData),
  deleteNeed: (id) => api.delete(`/needs/${id}`)
};
