import api from './api';

export const wishlistService = {
  getWishlist: () => api.get('/wishlist'),
  addToWishlist: (resourceId) => api.post(`/wishlist/${resourceId}`),
  removeFromWishlist: (resourceId) => api.delete(`/wishlist/${resourceId}`)
};
