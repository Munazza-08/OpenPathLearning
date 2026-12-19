import { Navigate, Route, Routes } from 'react-router-dom';
import { ContributorLayout } from '../layouts/ContributorLayout';
import { LearnerLayout } from '../layouts/LearnerLayout';
import { ReviewerLayout } from '../layouts/ReviewerLayout';
import { ChooseRolePage } from '../pages/auth/ChooseRolePage';
import { LandingPage } from '../pages/auth/LandingPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ContributorDashboardPage } from '../pages/contributor/ContributorDashboardPage';
import { ContributorManageContentPage } from '../pages/contributor/ContributorManageContentPage';
import { ContributorNotificationsPage } from '../pages/contributor/ContributorNotificationsPage';
import { ContributorProfilePage } from '../pages/contributor/ContributorProfilePage';
import { ContributorResourceDetailPage } from '../pages/contributor/ContributorResourceDetailPage';
import { ContributorUploadPage } from '../pages/contributor/ContributorUploadPage';
import { LearnerAccountPage } from '../pages/learner/LearnerAccountPage';
import { LearnerBookmarksPage } from '../pages/learner/LearnerBookmarksPage';
import { LearnerBrowseResourcesPage } from '../pages/learner/LearnerBrowseResourcesPage';
import { LearnerDashboardPage } from '../pages/learner/LearnerDashboardPage';
import { LearnerHistoryPage } from '../pages/learner/LearnerHistoryPage';
import { LearnerNotificationsPage } from '../pages/learner/LearnerNotificationsPage';
import { LearnerResourceDetailPage } from '../pages/learner/LearnerResourceDetailPage';
import { ReviewerContributorsPage } from '../pages/reviewer/ReviewerContributorsPage';
import { ReviewerDashboardPage } from '../pages/reviewer/ReviewerDashboardPage';
import { ReviewerHistoryPage } from '../pages/reviewer/ReviewerHistoryPage';
import { ReviewerNotificationsPage } from '../pages/reviewer/ReviewerNotificationsPage';
import { ReviewerPendingPage } from '../pages/reviewer/ReviewerPendingPage';
import { ReviewerProfilePage } from '../pages/reviewer/ReviewerProfilePage';
import { ReviewerResourceDetailPage } from '../pages/reviewer/ReviewerResourceDetailPage';
import { ROLES } from '../utils/constants';
import { GuestOnlyRoute, ProtectedRoute } from './ProtectedRoute';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public Landing Page */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/choose-role" element={<ChooseRolePage />} />

      {/* Auth Pages (redirects logged-in users to their role dashboard) */}
      <Route element={<GuestOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* LEARNER Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={[ROLES.LEARNER]} />}>
        <Route path="/learner" element={<LearnerLayout />}>
          <Route index element={<Navigate to="/learner/dashboard" replace />} />
          <Route path="dashboard" element={<LearnerDashboardPage />} />
          <Route path="resources" element={<LearnerBrowseResourcesPage />} />
          <Route path="resources/:id" element={<LearnerResourceDetailPage />} />
          <Route path="bookmarks" element={<LearnerBookmarksPage />} />
          <Route path="history" element={<LearnerHistoryPage />} />
          <Route path="notifications" element={<LearnerNotificationsPage />} />
          <Route path="account" element={<LearnerAccountPage />} />
        </Route>
      </Route>

      {/* CONTRIBUTOR Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={[ROLES.CONTRIBUTOR]} />}>
        <Route path="/contributor" element={<ContributorLayout />}>
          <Route index element={<Navigate to="/contributor/dashboard" replace />} />
          <Route path="dashboard" element={<ContributorDashboardPage />} />
          <Route path="upload-video" element={<ContributorUploadPage mode="VIDEO" />} />
          <Route path="upload-pdf" element={<ContributorUploadPage mode="PDF" />} />
          <Route path="resources" element={<ContributorManageContentPage />} />
          <Route path="resources/:id" element={<ContributorResourceDetailPage />} />
          <Route path="notifications" element={<ContributorNotificationsPage />} />
          <Route path="profile" element={<ContributorProfilePage />} />
        </Route>
      </Route>

      {/* REVIEWER Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={[ROLES.REVIEWER]} />}>
        <Route path="/reviewer" element={<ReviewerLayout />}>
          <Route index element={<Navigate to="/reviewer/dashboard" replace />} />
          <Route path="dashboard" element={<ReviewerDashboardPage />} />
          <Route path="pending" element={<ReviewerPendingPage />} />
          <Route path="resources/:id" element={<ReviewerResourceDetailPage />} />
          <Route path="history" element={<ReviewerHistoryPage />} />
          <Route path="contributors" element={<ReviewerContributorsPage />} />
          <Route path="notifications" element={<ReviewerNotificationsPage />} />
          <Route path="profile" element={<ReviewerProfilePage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
