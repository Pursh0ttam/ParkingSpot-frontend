import apiClient from './apiClient';

/**
 * Auth Service — handles all authentication API calls
 */
const authService = {
  /**
   * POST /auth/signup
   */
  async signup({ fullName, email, phone, password, role }) {
    const response = await apiClient.post('/auth/signup', {
      fullName,
      email,
      phone,
      password,
      role: role === 'host' ? 'owner' : 'user', // Map frontend role to backend
    });
    return response.data;
  },

  /**
   * POST /auth/login
   */
  async login(email, password) {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },

  /**
   * POST /auth/refresh
   * Browser sends httpOnly cookie automatically
   */
  async refresh() {
    const response = await apiClient.post('/auth/refresh');
    return response.data;
  },

  /**
   * POST /auth/logout
   */
  async logout() {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Ignore errors on logout — we clear local state anyway
    }
  },

  /**
   * GET /auth/me
   */
  async getMe() {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },
};

export default authService;
