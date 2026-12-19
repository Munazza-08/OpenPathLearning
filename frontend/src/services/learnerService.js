import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const learnerService = {
  /**
   * 9. GET /api/learner/dashboard
   * Fetch learner dashboard overview and analytics.
   */
  getDashboard: async () => {
    const response = await api.get(API_ENDPOINTS.LEARNER_DASHBOARD);
    return response.data;
  },

  /**
   * 10. GET /api/learner/bookmarks
   * Fetch bookmarked resources.
   */
  getBookmarks: async () => {
    const response = await api.get(API_ENDPOINTS.LEARNER_BOOKMARKS);
    return response.data;
  },

  /**
   * 11. POST /api/learner/bookmarks/{resourceId}
   * Add a bookmark.
   */
  addBookmark: async (resourceId) => {
    const response = await api.post(API_ENDPOINTS.LEARNER_BOOKMARK_ADD(resourceId));
    return response.data;
  },

  /**
   * 12. DELETE /api/learner/bookmarks/{resourceId}
   * Remove a bookmark.
   */
  removeBookmark: async (resourceId) => {
    const response = await api.delete(API_ENDPOINTS.LEARNER_BOOKMARK_REMOVE(resourceId));
    return response.data;
  },

  /**
   * 13. GET /api/learner/history
   * Fetch learning history.
   */
  getHistory: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.LEARNER_HISTORY, { params });
    return response.data;
  },

  /**
   * 14. POST /api/learner/history
   * Record a learning activity.
   */
  recordHistory: async (payload) => {
    const response = await api.post(API_ENDPOINTS.LEARNER_HISTORY_RECORD, payload);
    return response.data;
  },
};

export default learnerService;
