import { Bell, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../hooks/useNotifications';
import { ROLES } from '../utils/constants';

export function Topbar({ title, onOpenMobileMenu }) {
  const { user, role, isPreviewMode, exitPreviewMode } = useAuth();
  const { unreadCount } = useNotifications();

  const basePath =
    role === ROLES.CONTRIBUTOR
      ? '/contributor'
      : role === ROLES.REVIEWER
        ? '/reviewer'
        : '/learner';

  const notificationsPath = `${basePath}/notifications`;
  const profilePath = role === ROLES.LEARNER ? '/learner/account' : `${basePath}/profile`;

  const initials = (user?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="op-topbar">
      <div className="d-flex align-items-center gap-3">
        <button
          type="button"
          className="btn btn-light border d-lg-none p-2 rounded-3"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h5 className="fw-bold mb-0" style={{ color: '#181a42' }}>
            {title}
          </h5>
          <span className="text-muted" style={{ fontSize: '0.8rem' }}>
            {role ? `${role.charAt(0)}${role.slice(1).toLowerCase()} Workspace` : 'Workspace'}
          </span>
        </div>
      </div>

      <div className="d-flex align-items-center gap-2 gap-md-3">
        {isPreviewMode && (
          <div className="op-preview-banner d-none d-md-flex align-items-center gap-2 py-1 px-2">
            <span>Sample UI Preview (Offline)</span>
            <button
              type="button"
              className="btn btn-sm btn-warning fw-bold py-0 px-2"
              onClick={exitPreviewMode}
            >
              Exit Preview
            </button>
          </div>
        )}

        <Link
          to={notificationsPath}
          className="btn btn-light border position-relative rounded-circle d-inline-flex align-items-center justify-content-center"
          style={{ width: 40, height: 40 }}
          title="Notifications"
        >
          <Bell size={18} style={{ color: '#393d6b' }} />
          {unreadCount > 0 && (
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: '0.66rem' }}
            >
              {unreadCount}
            </span>
          )}
        </Link>

        <Link
          to={profilePath}
          className="d-inline-flex align-items-center gap-2 px-2 py-1 rounded-pill border bg-white text-decoration-none"
        >
          <div
            className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold text-white"
            style={{
              width: 32,
              height: 32,
              background: 'linear-gradient(135deg, #674ff4 0%, #5652f2 100%)',
              fontSize: '0.8rem',
            }}
          >
            {initials}
          </div>
          <div className="d-none sm:block d-sm-block pe-1 text-start lh-1">
            <div className="fw-semibold" style={{ fontSize: '0.84rem', color: '#181a42' }}>
              {user?.name || 'User'}
            </div>
            <small style={{ fontSize: '0.72rem', color: '#64688c' }}>{role}</small>
          </div>
        </Link>
      </div>
    </header>
  );
}
