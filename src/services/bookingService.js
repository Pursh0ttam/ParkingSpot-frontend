import apiClient from './apiClient';

const bookingService = {
  async create({ listingId, date, startTime, endTime, vehicleType, vehicleNumber }) {
    const response = await apiClient.post('/bookings', {
      listingId,
      date,
      startTime,
      endTime,
      vehicleType,
      vehicleNumber,
    });
    return response.data;
  },

  async getMy() {
    const response = await apiClient.get('/bookings/my');
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/bookings/${id}`);
    return response.data;
  },

  async cancel(id, reason = '') {
    const response = await apiClient.patch(`/bookings/${id}/cancel`, { reason });
    return response.data;
  },

  async getHostBookings() {
    const response = await apiClient.get('/bookings/host');
    return response.data;
  },

  async checkAvailability(listingId, date) {
    const response = await apiClient.get('/bookings/availability', {
      params: { listingId, date },
    });
    return response.data;
  },
};

export default bookingService;
