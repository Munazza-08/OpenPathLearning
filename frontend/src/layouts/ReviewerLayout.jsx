import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, ClipboardCheck, History, LayoutDashboard, User, Users } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../hooks/useNotifications';

const PAGE_TITLES = {
  '/reviewer/dashboard': 'Reviewer Overview',
  '/reviewer/pending': 'Pending Resources',
  '/reviewer/history': 'Review History',
  '/reviewer/contributors': 'Contributor Management',
  '/reviewer/notifications': 'Notifications',
  '/reviewer/profile': 'Reviewer Profile',
};

export function ReviewerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { to: '/reviewer/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/reviewer/pending', label: 'Pending Resources', icon: ClipboardCheck },
    { to: '/reviewer/history', label: 'Review History', icon: History },
    { to: '/reviewer/contributors', label: 'Contributors', icon: Users },
    { to: '/reviewer/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { to: '/reviewer/profile', label: 'Profile', icon: User },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/choose-role', { replace: true });
  };

  const title =
    PAGE_TITLES[location.pathname] ||
    (location.pathname.startsWith('/reviewer/resources/') ? 'Review Details' : 'Reviewer Dashboard');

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
