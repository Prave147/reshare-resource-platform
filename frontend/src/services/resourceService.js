import api from './api';

export const resourceService = {
  getResources: (params) => api.get('/resources', { params }),
  getResourceById: (id) => api.get(`/resources/${id}`),
  getNearbyResources: (lat, lng, radiusKm) => api.get('/resources/nearby', { params: { lat, lng, radiusKm } }),
  createResource: (resourceData) => api.post('/resources', resourceData),
  updateResource: (id, resourceData) => api.put(`/resources/${id}`, resourceData),
  deleteResource: (id) => api.delete(`/resources/${id}`)
};
