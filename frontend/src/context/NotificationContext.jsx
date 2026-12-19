import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import notificationService from '../services/notificationService';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage, unwrapList } from '../utils/formatters';
import { SAMPLE_PREVIEW_NOTIFICATIONS } from '../utils/samplePreviewData';

export const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { isAuthenticated, isPreviewMode } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) {
      setNotifications([]);
      return;
    }

    if (isPreviewMode) {
      setNotifications(SAMPLE_PREVIEW_NOTIFICATIONS);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await notificationService.getNotifications();
      const list = unwrapList(data, ['notifications', 'content', 'items', 'data']);
      setNotifications(list);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load notifications.'));
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, isPreviewMode]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const markAsRead = useCallback(
    async (id) => {
      if (isPreviewMode) {
        setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true, isRead: true } : n)));
        return;
      }
      await notificationService.markAsRead(id);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true, isRead: true } : n)));
    },
    [isPreviewMode]
  );

  const markAllAsRead = useCallback(async () => {
    if (isPreviewMode) {
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true, isRead: true })));
      return;
    }
    await notificationService.markAllAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true, isRead: true })));
  }, [isPreviewMode]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !(n.read ?? n.isRead)).length,
    [notifications]
  );

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      error,
      fetchNotifications,
      markAsRead,
      markAllAsRead,
    }),
    [notifications, unreadCount, loading, error, fetchNotifications, markAsRead, markAllAsRead]
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}
