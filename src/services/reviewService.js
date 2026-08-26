import apiClient from './apiClient';

const reviewService = {
  async create({ listingId, bookingId, rating, comment }) {
    const response = await apiClient.post('/reviews', {
      listingId,
      bookingId,
      rating,
      comment,
    });
    return response.data;
  },

  async getByListing(listingId, { page = 1, limit = 10 } = {}) {
    const response = await apiClient.get(`/reviews/listing/${listingId}`, {
      params: { page, limit },
    });
    return response.data;
  },

  async getMy() {
    const response = await apiClient.get('/reviews/my');
    return response.data;
  },
};

export default reviewService;
