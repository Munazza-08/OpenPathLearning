import { ROLES } from './constants';

/**
 * Clearly labeled UI preview data used ONLY when the user toggles
 * "UI Preview Mode (Backend Disconnected)". Never displayed as live server data.
 */
export const SAMPLE_PREVIEW_USERS = {
  [ROLES.LEARNER]: {
    id: 101,
    name: 'Yashi',
    email: 'yashi.learner@openpath.edu',
    role: ROLES.LEARNER,
    joinedAt: '2026-09-12T10:00:00Z',
  },
  [ROLES.CONTRIBUTOR]: {
    id: 201,
    name: 'Arjun',
    email: 'arjun.contributor@openpath.edu',
    role: ROLES.CONTRIBUTOR,
    joinedAt: '2026-08-01T10:00:00Z',
  },
  [ROLES.REVIEWER]: {
    id: 301,
    name: 'Dr. Kavya',
    email: 'kavya.reviewer@openpath.edu',
    role: ROLES.REVIEWER,
    joinedAt: '2026-06-15T10:00:00Z',
  },
};

export const SAMPLE_PREVIEW_RESOURCES = [
  {
    id: 1,
    title: 'Web Development Basics',
    description: 'Complete introduction to semantic HTML5, modern CSS Grid/Flexbox, and responsive layouts.',
    topic: 'Web Development',
    language: 'English',
    learningLevel: 'LOW',
    minInternetSpeed: '5 Mbps',
    type: 'VIDEO',
    status: 'APPROVED',
    videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
    contributorName: 'Arjun',
    createdAt: '2026-12-14T09:30:00Z',
  },
  {
    id: 2,
    title: 'React Basics',
    description: 'Components, props, state, hooks, and building single-page applications with React.',
    topic: 'Web Development',
    language: 'Telugu',
    learningLevel: 'MEDIUM',
    minInternetSpeed: '10 Mbps',
    type: 'VIDEO',
    status: 'APPROVED',
    videoUrl: 'https://www.youtube.com/watch?v=bMknfKXIFA8',
    contributorName: 'Arjun',
    createdAt: '2026-12-15T14:20:00Z',
  },
  {
    id: 3,
    title: 'Python for Beginners',
    description: 'Step-by-step guide to variables, control flow, functions, and data structures in Python.',
    topic: 'Python Programming',
    language: 'English',
    learningLevel: 'LOW',
    minInternetSpeed: '5 Mbps',
    type: 'PDF',
    status: 'APPROVED',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    contributorName: 'Priya',
    createdAt: '2026-12-13T11:00:00Z',
  },
  {
    id: 4,
    title: 'Machine Learning Basics',
    description: 'Supervised vs unsupervised learning, regression, classification, and model evaluation.',
    topic: 'Machine Learning',
    language: 'Hindi',
    learningLevel: 'HIGH',
    minInternetSpeed: '15 Mbps',
    type: 'VIDEO',
    status: 'APPROVED',
    videoUrl: 'https://www.youtube.com/watch?v=GwIo3gDZCVQ',
    contributorName: 'Rahul',
    createdAt: '2026-12-12T16:45:00Z',
  },
];

export const SAMPLE_PREVIEW_LEARNER_DASHBOARD = {
  lastWatched: SAMPLE_PREVIEW_RESOURCES[0],
  overallProgress: 72,
  totalCourses: 12,
  totalVideos: 48,
  bookmarksCount: 5,
  savedListCount: 3,
  popularTopics: ['Web Development', 'Python Programming', 'Data Science', 'Machine Learning'],
};

export const SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD = {
  uploadedVideos: 12,
  uploadedPdfs: 8,
  pendingUpdates: 2,
  recentContributions: [
    { ...SAMPLE_PREVIEW_RESOURCES[1], status: 'APPROVED' },
    { ...SAMPLE_PREVIEW_RESOURCES[2], status: 'PENDING', contributorName: 'Arjun' },
    {
      id: 5,
      title: 'Data Visualization with Matplotlib',
      description: 'Creating clear charts and visual reports.',
      topic: 'Data Science',
      language: 'English',
      learningLevel: 'HIGH',
      minInternetSpeed: '8 Mbps',
      type: 'VIDEO',
      status: 'CHANGES_REQUESTED',
      reviewerComment: 'Please add sample notebook links in the description.',
      contributorName: 'Arjun',
      createdAt: '2026-12-10T08:00:00Z',
    },
  ],
};

export const SAMPLE_PREVIEW_REVIEWER_DASHBOARD = {
  pendingCount: 3,
  approvedCount: 24,
  changesRequestedCount: 4,
  rejectedCount: 2,
  contributorsCount: 11,
};

export const SAMPLE_PREVIEW_PENDING = [
  {
    id: 201,
    title: 'React Basics',
    description: 'Introduction to React concepts, JSX, hooks, and component architecture.',
    topic: 'Web Development',
    language: 'English',
    learningLevel: 'MEDIUM',
    minInternetSpeed: '10 Mbps',
    type: 'VIDEO',
    status: 'PENDING',
    videoUrl: 'https://www.youtube.com/watch?v=bMknfKXIFA8',
    contributorName: 'Arjun',
    createdAt: '2026-12-17T10:00:00Z',
  },
  {
    id: 202,
    title: 'Python Notes',
    description: 'Comprehensive study notes covering Python syntax, OOP, and modules.',
    topic: 'Python Programming',
    language: 'English',
    learningLevel: 'LOW',
    minInternetSpeed: '2 Mbps',
    type: 'PDF',
    status: 'PENDING',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    contributorName: 'Priya',
    createdAt: '2026-12-16T09:00:00Z',
  },
  {
    id: 203,
    title: 'Data Structures',
    description: 'Arrays, linked lists, trees, graphs, and algorithmic complexity explained visually.',
    topic: 'Data Science',
    language: 'Hindi',
    learningLevel: 'MEDIUM',
    minInternetSpeed: '10 Mbps',
    type: 'VIDEO',
    status: 'PENDING',
    videoUrl: 'https://www.youtube.com/watch?v=8hly31xKli0',
    contributorName: 'Rahul',
    createdAt: '2026-12-15T09:00:00Z',
  },
];

export const SAMPLE_PREVIEW_REVIEW_HISTORY = [
  {
    id: 301,
    resourceId: 1,
    title: 'React Basics',
    status: 'APPROVED',
    reviewedAt: '2026-12-15T12:00:00Z',
    comment: 'Clear explanation and audio quality.',
  },
  {
    id: 302,
    resourceId: 5,
    title: 'Python for Beginners',
    status: 'CHANGES_REQUESTED',
    reviewedAt: '2026-12-15T09:00:00Z',
    comment: 'Please include exercise files in the PDF appendix.',
  },
  {
    id: 303,
    resourceId: 6,
    title: 'Data Structures',
    status: 'REJECTED',
    reviewedAt: '2026-12-12T15:00:00Z',
    comment: 'Video link is broken / unreachable.',
  },
];

export const SAMPLE_PREVIEW_CONTRIBUTORS = [
  { id: 1, name: 'Arjun', email: 'arjun@openpath.edu', totalSubmissions: 20, approvedCount: 18, active: true, createdAt: '2026-08-01T10:00:00Z' },
  { id: 2, name: 'Priya', email: 'priya@openpath.edu', totalSubmissions: 14, approvedCount: 12, active: true, createdAt: '2026-09-10T10:00:00Z' },
  { id: 3, name: 'Rahul', email: 'rahul@openpath.edu', totalSubmissions: 9, approvedCount: 7, active: true, createdAt: '2026-10-05T10:00:00Z' },
];

export const SAMPLE_PREVIEW_NOTIFICATIONS = [
  {
    id: 1,
    title: 'New Resource Available',
    message: 'React Basics has been published in Web Development.',
    read: false,
    createdAt: '2026-12-17T08:30:00Z',
  },
  {
    id: 2,
    title: 'Submission Update',
    message: 'Your resource review status has been updated.',
    read: true,
    createdAt: '2026-12-16T14:15:00Z',
  },
];
