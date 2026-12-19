import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const profileService = {
  /**
   * 33. GET /api/users/profile
   * Fetch the authenticated user's profile.
   */
  getProfile: async () => {
    const response = await api.get(API_ENDPOINTS.USER_PROFILE);
    return response.data;
  },
};

export default profileService;
