import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const reviewerService = {
  /**
   * 21. GET /api/reviewer/dashboard
   * Fetch reviewer dashboard statistics.
   */
  getDashboard: async () => {
    const response = await api.get(API_ENDPOINTS.REVIEWER_DASHBOARD);
    return response.data;
  },

  /**
   * 22. GET /api/reviewer/resources/pending
   * Fetch resources awaiting review.
   */
  getPendingResources: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.REVIEWER_PENDING, { params });
    return response.data;
  },

  /**
   * 23. GET /api/reviewer/resources/{id}
   * View complete resource details for review.
   */
  getResourceForReview: async (id) => {
    const response = await api.get(API_ENDPOINTS.REVIEWER_RESOURCE_DETAIL(id));
    return response.data;
  },

  /**
   * 24. PUT /api/reviewer/resources/{id}/approve
   * Approve a resource.
   */
  approveResource: async (id, payload = {}) => {
    const response = await api.put(API_ENDPOINTS.REVIEWER_APPROVE(id), payload);
    return response.data;
  },

  /**
   * 25. PUT /api/reviewer/resources/{id}/reject
   * Reject a resource.
   */
  rejectResource: async (id, payload = {}) => {
    const response = await api.put(API_ENDPOINTS.REVIEWER_REJECT(id), payload);
    return response.data;
  },

  /**
   * 26. PUT /api/reviewer/resources/{id}/request-changes
   * Request corrections from the contributor.
   */
  requestChanges: async (id, payload = {}) => {
    const response = await api.put(API_ENDPOINTS.REVIEWER_REQUEST_CHANGES(id), payload);
    return response.data;
  },

  /**
   * 27. GET /api/reviewer/history
   * Fetch previous review activities.
   */
  getReviewHistory: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.REVIEWER_HISTORY, { params });
    return response.data;
  },

  /**
   * 28. GET /api/reviewer/contributors
   * Fetch contributor information.
   */
  getContributors: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.REVIEWER_CONTRIBUTORS_LIST, { params });
    return response.data;
  },

  /**
   * 29. POST /api/reviewer/contributors
   * Create a contributor account.
   */
  createContributor: async (payload) => {
    const response = await api.post(API_ENDPOINTS.REVIEWER_CONTRIBUTORS_CREATE, payload);
    return response.data;
  },
};

export default reviewerService;
