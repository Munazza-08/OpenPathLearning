import { useEffect, useState } from 'react';
import { ArrowRight, Bell, Bookmark, History } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProfileView } from '../../components/ProfileView';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import learnerService from '../../services/learnerService';
import { unwrapList } from '../../utils/formatters';

export function LearnerAccountPage() {
  const { isPreviewMode } = useAuth();
  const { unreadCount } = useNotifications();
  const [counts, setCounts] = useState({ bookmarks: 0, history: 0 });

  useEffect(() => {
    if (isPreviewMode) {
      setCounts({ bookmarks: 5, history: 3 });
      return;
    }

    Promise.all([
      learnerService.getBookmarks().catch(() => []),
      learnerService.getHistory().catch(() => []),
    ]).then(([bmData, histData]) => {
      setCounts({
        bookmarks: unwrapList(bmData, ['bookmarks', 'resources', 'content', 'data']).length,
        history: unwrapList(histData, ['history', 'activities', 'content', 'data']).length,
      });
    });
  }, [isPreviewMode]);

  return (
    <ProfileView>
      <div className="op-panel-card h-100 d-flex flex-column gap-3">
        <h5 className="fw-bold mb-1">My Account Shortcuts</h5>

        <Link to="/learner/bookmarks" className="op-resource-row text-decoration-none">
          <div className="d-flex align-items-center gap-3">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: 42, height: 42, background: '#fff7db', color: '#d99000' }}
            >
              <Bookmark size={20} />
            </div>
            <div>
              <div className="fw-bold" style={{ color: '#181a42' }}>
                Bookmarks ({counts.bookmarks})
              </div>
              <div className="small text-muted">Saved courses, videos, and PDFs</div>
            </div>
          </div>
          <span className="fw-semibold d-inline-flex align-items-center gap-1" style={{ color: '#5c4df0' }}>
            View <ArrowRight size={15} />
          </span>
        </Link>

        <Link to="/learner/history" className="op-resource-row text-decoration-none">
          <div className="d-flex align-items-center gap-3">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: 42, height: 42, background: '#ecebff', color: '#5c4df0' }}
            >
              <History size={20} />
            </div>
            <div>
              <div className="fw-bold" style={{ color: '#181a42' }}>
                Learning History ({counts.history})
              </div>
              <div className="small text-muted">Continue where you left off</div>
            </div>
          </div>
          <span className="fw-semibold d-inline-flex align-items-center gap-1" style={{ color: '#5c4df0' }}>
            View <ArrowRight size={15} />
          </span>
        </Link>

        <Link to="/learner/notifications" className="op-resource-row text-decoration-none">
          <div className="d-flex align-items-center gap-3">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: 42, height: 42, background: '#e7f8ef', color: '#198754' }}
            >
              <Bell size={20} />
            </div>
            <div>
              <div className="fw-bold" style={{ color: '#181a42' }}>
                Notifications ({unreadCount} unread)
              </div>
              <div className="small text-muted">Course alerts and platform updates</div>
            </div>
          </div>
          <span className="fw-semibold d-inline-flex align-items-center gap-1" style={{ color: '#5c4df0' }}>
            View <ArrowRight size={15} />
          </span>
        </Link>
      </div>
    </ProfileView>
  );
}
