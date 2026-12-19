import { Bell, Check, CheckCheck } from 'lucide-react';
import { useState } from 'react';
import { useNotifications } from '../hooks/useNotifications';
import { formatRelativeTime, getErrorMessage } from '../utils/formatters';
import { EmptyState } from './EmptyState';
import { LoadingSpinner } from './LoadingSpinner';
import { StateAlert } from './StateAlert';

export function NotificationsView() {
  const { notifications, unreadCount, loading, error, fetchNotifications, markAsRead, markAllAsRead } =
    useNotifications();
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  const handleMarkRead = async (id) => {
    setActionError('');
    try {
      await markAsRead(id);
    } catch (err) {
      setActionError(getErrorMessage(err, 'Could not mark notification as read.'));
    }
  };

  const handleMarkAll = async () => {
    setActionError('');
    setActionSuccess('');
    try {
      await markAllAsRead();
      setActionSuccess('All notifications marked as read.');
    } catch (err) {
      setActionError(getErrorMessage(err, 'Could not mark all notifications as read.'));
    }
  };

  return (
    <div className="op-panel-card">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div>
          <h4 className="fw-bold mb-1">Notifications</h4>
          <p className="text-muted mb-0 small">
            Stay updated with review approvals, new content, and account activity ({unreadCount} unread)
          </p>
        </div>
        {notifications.length > 0 && unreadCount > 0 && (
          <button
            type="button"
            className="btn btn-openpath btn-sm d-inline-flex align-items-center gap-2"
            onClick={handleMarkAll}
          >
            <CheckCheck size={16} />
            Mark All Read
          </button>
        )}
      </div>

      <StateAlert type="danger" message={error || actionError} onRetry={fetchNotifications} />
      <StateAlert type="success" message={actionSuccess} onDismiss={() => setActionSuccess('')} />

      {loading ? (
        <LoadingSpinner label="Loading notifications..." />
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications yet"
          description="You are all caught up. Notifications from the backend will appear here."
        />
      ) : (
        <div className="d-flex flex-column gap-2">
          {notifications.map((item) => {
            const isRead = Boolean(item.read ?? item.isRead);
            return (
              <div
                key={item.id}
                className="op-resource-row"
                style={{
                  background: isRead ? '#fbfcff' : '#f2f1ff',
                  borderColor: isRead ? '#e6e9fa' : '#ccc6ff',
                }}
              >
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 mt-1"
                    style={{
                      width: 38,
                      height: 38,
                      background: isRead ? '#eceef9' : '#5c4df0',
                      color: isRead ? '#64688c' : '#ffffff',
                    }}
                  >
                    <Bell size={17} />
                  </div>
                  <div>
                    <div className="fw-bold" style={{ color: '#181a42' }}>
                      {item.title || 'Notification'}
                    </div>
                    <div style={{ color: '#4c5178', fontSize: '0.92rem' }}>
                      {item.message || item.content}
                    </div>
                    <small className="text-muted">{formatRelativeTime(item.createdAt)}</small>
                  </div>
                </div>

                {!isRead && (
                  <button
                    type="button"
                    className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1 flex-shrink-0"
                    onClick={() => handleMarkRead(item.id)}
                  >
                    <Check size={14} />
                    Mark Read
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
