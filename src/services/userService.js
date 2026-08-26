import apiClient from './apiClient';

const userService = {
  async getProfile() {
    const response = await apiClient.get('/users/profile');
    return response.data;
  },

  async updateProfile(data) {
    const response = await apiClient.patch('/users/profile', data);
    return response.data;
  },

  async getVehicles() {
    const response = await apiClient.get('/users/vehicles');
    return response.data;
  },

  async addVehicle({ type, brand, model, color, plateNumber }) {
    const response = await apiClient.post('/users/vehicles', {
      type,
      brand,
      model,
      color,
      plateNumber,
    });
    return response.data;
  },

  async updateVehicle(id, data) {
    const response = await apiClient.patch(`/users/vehicles/${id}`, data);
    return response.data;
  },

  async deleteVehicle(id) {
    const response = await apiClient.delete(`/users/vehicles/${id}`);
    return response.data;
  },
};

export default userService;
