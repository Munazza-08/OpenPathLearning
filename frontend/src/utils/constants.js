export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const ROLES = {
  LEARNER: 'LEARNER',
  CONTRIBUTOR: 'CONTRIBUTOR',
  REVIEWER: 'REVIEWER',
};

export const ROLE_META = {
  [ROLES.LEARNER]: {
    label: 'Learner',
    description: 'Access and explore learning resources',
    dashboardPath: '/learner/dashboard',
    canRegister: true,
  },
  [ROLES.CONTRIBUTOR]: {
    label: 'Contributor',
    description: 'Upload and share resources',
    dashboardPath: '/contributor/dashboard',
    canRegister: false,
  },
  [ROLES.REVIEWER]: {
    label: 'Reviewer',
    description: 'Review and approve resources',
    dashboardPath: '/reviewer/dashboard',
    canRegister: false,
  },
};

export const ROLE_DASHBOARDS = {
  [ROLES.LEARNER]: '/learner/dashboard',
  [ROLES.CONTRIBUTOR]: '/contributor/dashboard',
  [ROLES.REVIEWER]: '/reviewer/dashboard',
};

/**
 * Centralized 33 planned Spring Boot backend API endpoints.
 * Do not add undocumented endpoints outside this contract.
 */
export const API_ENDPOINTS = {
  // A. AUTHENTICATION (4)
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_ME: '/api/auth/me',
  AUTH_LOGOUT: '/api/auth/logout',

  // B. COMMON RESOURCES (4)
  RESOURCES_LIST: '/api/resources',
  RESOURCES_DETAIL: (id) => `/api/resources/${id}`,
  RESOURCES_SEARCH: '/api/resources/search',
  RESOURCES_FILTER: '/api/resources/filter',

  // C. LEARNER (6)
  LEARNER_DASHBOARD: '/api/learner/dashboard',
  LEARNER_BOOKMARKS: '/api/learner/bookmarks',
  LEARNER_BOOKMARK_ADD: (resourceId) => `/api/learner/bookmarks/${resourceId}`,
  LEARNER_BOOKMARK_REMOVE: (resourceId) => `/api/learner/bookmarks/${resourceId}`,
  LEARNER_HISTORY: '/api/learner/history',
  LEARNER_HISTORY_RECORD: '/api/learner/history',

  // D. CONTRIBUTOR (6)
  CONTRIBUTOR_DASHBOARD: '/api/contributor/dashboard',
  CONTRIBUTOR_RESOURCES_CREATE: '/api/contributor/resources',
  CONTRIBUTOR_RESOURCES_LIST: '/api/contributor/resources',
  CONTRIBUTOR_RESOURCES_DETAIL: (id) => `/api/contributor/resources/${id}`,
  CONTRIBUTOR_RESOURCES_UPDATE: (id) => `/api/contributor/resources/${id}`,
  CONTRIBUTOR_RESOURCES_DELETE: (id) => `/api/contributor/resources/${id}`,

  // E. REVIEWER (8)
  REVIEWER_DASHBOARD: '/api/reviewer/dashboard',
  REVIEWER_PENDING: '/api/reviewer/resources/pending',
  REVIEWER_RESOURCE_DETAIL: (id) => `/api/reviewer/resources/${id}`,
  REVIEWER_APPROVE: (id) => `/api/reviewer/resources/${id}/approve`,
  REVIEWER_REJECT: (id) => `/api/reviewer/resources/${id}/reject`,
  REVIEWER_REQUEST_CHANGES: (id) => `/api/reviewer/resources/${id}/request-changes`,
  REVIEWER_HISTORY: '/api/reviewer/history',
  REVIEWER_CONTRIBUTORS_LIST: '/api/reviewer/contributors',

  // F. CONTRIBUTOR MANAGEMENT (1)
  REVIEWER_CONTRIBUTORS_CREATE: '/api/reviewer/contributors',

  // G. NOTIFICATIONS & PROFILE (4)
  NOTIFICATIONS_LIST: '/api/notifications',
  NOTIFICATIONS_READ: (id) => `/api/notifications/${id}/read`,
  NOTIFICATIONS_READ_ALL: '/api/notifications/read-all',
  USER_PROFILE: '/api/users/profile',
};

export const TOPICS = [
  'Web Development',
  'Python Programming',
  'Data Science',
  'Machine Learning',
  'Cloud Computing',
  'Cybersecurity',
  'Database Systems',
  'Mobile Development',
];

export const LANGUAGES = ['English', 'Telugu', 'Hindi', 'Tamil', 'Spanish'];

export const LEARNING_LEVELS = [
  { label: 'Low', value: 'LOW', subtitle: 'Beginner' },
  { label: 'Medium', value: 'MEDIUM', subtitle: 'Intermediate' },
  { label: 'High', value: 'HIGH', subtitle: 'Advanced' },
];

export const INTERNET_SPEEDS = [
  { label: 'Low (2 Mbps)', value: '2 Mbps' },
  { label: 'Medium (5 Mbps)', value: '5 Mbps' },
  { label: 'Standard (10 Mbps)', value: '10 Mbps' },
  { label: 'High (15+ Mbps)', value: '15 Mbps' },
];

export const RESOURCE_STATUSES = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CHANGES_REQUESTED: 'CHANGES_REQUESTED',
};

export const TOKEN_STORAGE_KEY = 'openpath_access_token';
export const USER_STORAGE_KEY = 'openpath_user';
export const PREVIEW_MODE_KEY = 'openpath_ui_preview_mode';
