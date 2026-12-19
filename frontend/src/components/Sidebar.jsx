import { NavLink } from 'react-router-dom';
import { LogOut, X } from 'lucide-react';
import { OpenPathLogo } from '../assets/OpenPathIllustrations';

export function Sidebar({ navItems, onLogout, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && <div className="op-sidebar-backdrop d-lg-none" onClick={onCloseMobile} />}
      <aside className={`op-sidebar ${mobileOpen ? 'open' : ''}`}>
        <div>
          <div className="d-flex align-items-center justify-content-between op-sidebar-brand">
            <OpenPathLogo size={32} subtitle="Open Path Learning" />
            <button
              type="button"
              className="btn btn-sm text-white d-lg-none p-1"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="op-sidebar-nav" aria-label="Role navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onCloseMobile}
                  className={({ isActive }) => `op-sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span className="flex-grow-1">{item.label}</span>
                  {item.badge > 0 && (
                    <span className="badge rounded-pill bg-danger" style={{ fontSize: '0.7rem' }}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <button type="button" className="op-sidebar-logout mt-3" onClick={onLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
}
