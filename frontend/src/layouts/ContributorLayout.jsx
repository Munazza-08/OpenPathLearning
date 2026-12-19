import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, FileUp, FolderKanban, Home, User, Video } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../hooks/useNotifications';

const PAGE_TITLES = {
  '/contributor/dashboard': 'Contributor Home',
  '/contributor/upload-video': 'Upload Video',
  '/contributor/upload-pdf': 'Upload PDF',
  '/contributor/resources': 'Manage Content',
  '/contributor/notifications': 'Notifications',
  '/contributor/profile': 'Contributor Profile',
};

export function ContributorLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { to: '/contributor/dashboard', label: 'Home', icon: Home, end: true },
    { to: '/contributor/upload-video', label: 'Upload Video', icon: Video },
    { to: '/contributor/upload-pdf', label: 'Upload PDF', icon: FileUp },
    { to: '/contributor/resources', label: 'Manage Content', icon: FolderKanban },
    { to: '/contributor/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { to: '/contributor/profile', label: 'Profile', icon: User },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/choose-role', { replace: true });
  };

  const title =
    PAGE_TITLES[location.pathname] ||
    (location.pathname.startsWith('/contributor/resources/') ? 'Submission Details' : 'Contributor Dashboard');

  return (
    <div className="op-dashboard-shell">
      <Sidebar
        navItems={navItems}
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <main className="op-main-workspace">
        <Topbar title={title} onOpenMobileMenu={() => setMobileOpen(true)} />
        <Outlet />
      </main>
    </div>
  );
}
