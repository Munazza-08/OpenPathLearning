import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const authService = {
  /**
   * 1. POST /api/auth/register
   * Register a new LEARNER account.
   */
  register: async (payload) => {
    const response = await api.post(API_ENDPOINTS.AUTH_REGISTER, payload);
    return response.data;
  },

  /**
   * 2. POST /api/auth/login
   * Authenticate user and return JWT + user payload.
   */
  login: async (credentials) => {
    const response = await api.post(API_ENDPOINTS.AUTH_LOGIN, credentials);
    return response.data;
  },

  /**
   * 3. GET /api/auth/me
   * Get currently authenticated user details and role.
   */
  getMe: async () => {
    const response = await api.get(API_ENDPOINTS.AUTH_ME);
    return response.data;
  },

  /**
   * 4. POST /api/auth/logout
   * Logout the current user.
   */
  logout: async () => {
    const response = await api.post(API_ENDPOINTS.AUTH_LOGOUT);
    return response.data;
  },
};

export default authService;
