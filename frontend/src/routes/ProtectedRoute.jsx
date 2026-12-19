import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';
import { ROLE_DASHBOARDS } from '../utils/constants';

export function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner fullScreen label="Verifying authentication..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    const targetDashboard = ROLE_DASHBOARDS[role] || '/choose-role';
    return <Navigate to={targetDashboard} replace />;
  }

  return <Outlet />;
}

export function GuestOnlyRoute() {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner fullScreen label="Loading OpenPath..." />;
  }

  if (isAuthenticated && role) {
    return <Navigate to={ROLE_DASHBOARDS[role] || '/'} replace />;
  }

  return <Outlet />;
}
