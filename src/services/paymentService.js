import apiClient from './apiClient';

const paymentService = {
  async initiate(bookingId) {
    const response = await apiClient.post('/payments/initiate', { bookingId });
    return response.data;
  },

  async verify({ razorpayOrderId, razorpayPaymentId, razorpaySignature }) {
    const response = await apiClient.post('/payments/verify', {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });
    return response.data;
  },

  async refund(paymentId, reason = '') {
    const response = await apiClient.post('/payments/refund', { paymentId, reason });
    return response.data;
  },

  async getByBooking(bookingId) {
    const response = await apiClient.get(`/payments/booking/${bookingId}`);
    return response.data;
  },
};

export default paymentService;
