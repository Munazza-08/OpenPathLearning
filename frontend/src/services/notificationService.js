import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const notificationService = {
  /**
   * 30. GET /api/notifications
   * Fetch notifications for the authenticated user.
   */
  getNotifications: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.NOTIFICATIONS_LIST, { params });
    return response.data;
  },

  /**
   * 31. PUT /api/notifications/{id}/read
   * Mark an individual notification as read.
   */
  markAsRead: async (id) => {
    const response = await api.put(API_ENDPOINTS.NOTIFICATIONS_READ(id));
    return response.data;
  },

  /**
   * 32. PUT /api/notifications/read-all
   * Mark all notifications as read.
   */
  markAllAsRead: async () => {
    const response = await api.put(API_ENDPOINTS.NOTIFICATIONS_READ_ALL);
    return response.data;
  },
};

export default notificationService;
