import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const contributorService = {
  /**
   * 15. GET /api/contributor/dashboard
   * Fetch contributor dashboard statistics.
   */
  getDashboard: async () => {
    const response = await api.get(API_ENDPOINTS.CONTRIBUTOR_DASHBOARD);
    return response.data;
  },

  /**
   * 16. POST /api/contributor/resources
   * Submit a learning resource using multipart/form-data (PDF upload, video upload, or video URL).
   */
  createResource: async (formData, onUploadProgress) => {
    const response = await api.post(API_ENDPOINTS.CONTRIBUTOR_RESOURCES_CREATE, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });
    return response.data;
  },

  /**
   * 17. GET /api/contributor/resources
   * Fetch contributor's own submitted resources.
   */
  getMyResources: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.CONTRIBUTOR_RESOURCES_LIST, { params });
    return response.data;
  },

  /**
   * 18. GET /api/contributor/resources/{id}
   * View an individual submission.
   */
  getMyResourceById: async (id) => {
    const response = await api.get(API_ENDPOINTS.CONTRIBUTOR_RESOURCES_DETAIL(id));
    return response.data;
  },

  /**
   * 19. PUT /api/contributor/resources/{id}
   * Update a submission where permitted.
   */
  updateResource: async (id, payload) => {
    const isFormData = payload instanceof FormData;
    const response = await api.put(API_ENDPOINTS.CONTRIBUTOR_RESOURCES_UPDATE(id), payload, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
    });
    return response.data;
  },

  /**
   * 20. DELETE /api/contributor/resources/{id}
   * Delete a submission where permitted.
   */
  deleteResource: async (id) => {
    const response = await api.delete(API_ENDPOINTS.CONTRIBUTOR_RESOURCES_DELETE(id));
    return response.data;
  },
};

export default contributorService;
