import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const resourceService = {
  /**
   * 5. GET /api/resources
   * Fetch approved learning resources.
   */
  getApprovedResources: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.RESOURCES_LIST, { params });
    return response.data;
  },

  /**
   * 6. GET /api/resources/{id}
   * Fetch individual approved resource details.
   */
  getResourceById: async (id) => {
    const response = await api.get(API_ENDPOINTS.RESOURCES_DETAIL(id));
    return response.data;
  },

  /**
   * 7. GET /api/resources/search
   * Search resources by keyword.
   */
  searchResources: async (keyword, extraParams = {}) => {
    const response = await api.get(API_ENDPOINTS.RESOURCES_SEARCH, {
      params: { keyword, query: keyword, q: keyword, ...extraParams },
    });
    return response.data;
  },

  /**
   * 8. GET /api/resources/filter
   * Filter resources by topic, language, learning level, internet speed, etc.
   */
  filterResources: async (filters = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(filters).filter(([, value]) => value !== undefined && value !== null && value !== '')
    );
    const response = await api.get(API_ENDPOINTS.RESOURCES_FILTER, { params: cleanParams });
    return response.data;
  },
};

export default resourceService;
