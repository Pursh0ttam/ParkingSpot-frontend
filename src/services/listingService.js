import apiClient from './apiClient';

const listingService = {
  async create(data) {
    const response = await apiClient.post('/listings', data);
    return response.data;
  },

  async getAll(params = {}) {
    const response = await apiClient.get('/listings', { params });
    return response.data;
  },

  async getNearby({ lat, lng, radius = 5, vehicleType, spaceType, maxPrice, page, limit }) {
    const params = { lat, lng, radius };
    if (vehicleType && vehicleType !== 'all') params.vehicleType = vehicleType;
    if (spaceType && spaceType !== 'all') params.spaceType = spaceType;
    if (maxPrice) params.maxPrice = maxPrice;
    if (page) params.page = page;
    if (limit) params.limit = limit;
    const response = await apiClient.get('/listings/nearby', { params });
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/listings/${id}`);
    return response.data;
  },

  async getMy() {
    const response = await apiClient.get('/listings/my');
    return response.data;
  },

  async update(id, data) {
    const response = await apiClient.patch(`/listings/${id}`, data);
    return response.data;
  },

  async delete(id) {
    const response = await apiClient.delete(`/listings/${id}`);
    return response.data;
  },
};

export default listingService;
