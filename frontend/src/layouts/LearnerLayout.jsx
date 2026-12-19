import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Bookmark, Compass, History, Home, User } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../hooks/useNotifications';

const PAGE_TITLES = {
  '/learner/dashboard': 'Learner Home',
  '/learner/resources': 'Course Selection & Browse',
  '/learner/bookmarks': 'My Bookmarks',
  '/learner/history': 'Learning History',
  '/learner/notifications': 'Notifications',
  '/learner/account': 'My Account & Profile',
};

export function LearnerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { to: '/learner/dashboard', label: 'Home', icon: Home, end: true },
    { to: '/learner/resources', label: 'Course Selection', icon: Compass },
    { to: '/learner/bookmarks', label: 'Bookmarks', icon: Bookmark },
    { to: '/learner/history', label: 'History', icon: History },
    { to: '/learner/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { to: '/learner/account', label: 'Account', icon: User },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/choose-role', { replace: true });
  };

  const title =
    PAGE_TITLES[location.pathname] ||
    (location.pathname.startsWith('/learner/resources/') ? 'Resource Details' : 'Learner Dashboard');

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
