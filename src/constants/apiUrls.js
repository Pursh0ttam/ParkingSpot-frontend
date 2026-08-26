export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const API_URLS = {
  // Auth
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  REFRESH: '/auth/refresh',
  LOGOUT: '/auth/logout',

  // Users
  PROFILE: '/users/profile',

  // Listings
  LISTINGS: '/listings',
  LISTINGS_NEARBY: '/listings/nearby',

  // Bookings
  BOOKINGS: '/bookings',
  MY_BOOKINGS: '/bookings/my',

  // Payments
  PAYMENTS_INITIATE: '/payments/initiate',
  PAYMENTS_CALLBACK: '/payments/callback',

  // Reviews
  REVIEWS: '/reviews',
};
