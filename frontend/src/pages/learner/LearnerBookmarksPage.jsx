import { useCallback, useEffect, useState } from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ResourceCard } from '../../components/ResourceCard';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import learnerService from '../../services/learnerService';
import { getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_RESOURCES } from '../../utils/samplePreviewData';

export function LearnerBookmarksPage() {
  const { isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadBookmarks = useCallback(async () => {
    if (isPreviewMode) {
      setBookmarks(SAMPLE_PREVIEW_RESOURCES.slice(0, 2));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await learnerService.getBookmarks();
      const list = unwrapList(data, ['bookmarks', 'resources', 'content', 'data'])
        .map((b) => normalizeResource(b.resource || b))
        .filter(Boolean);
      setBookmarks(list);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load bookmarks.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  const handleRemove = async (resource) => {
    try {
      if (!isPreviewMode) {
        await learnerService.removeBookmark(resource.id);
      }
      setBookmarks((prev) => prev.filter((item) => item.id !== resource.id));
      setSuccess(`Removed "${resource.title}" from bookmarks.`);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not remove bookmark.'));
    }
  };

  return (
    <div className="op-panel-card">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div>
          <h4 className="fw-bold mb-1">My Bookmarks</h4>
          <p className="text-muted small mb-0">Quick access to your saved videos and PDF guides.</p>
        </div>
        <Link to="/learner/resources" className="btn btn-openpath btn-sm">
          Explore More Resources
        </Link>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadBookmarks} />
      <StateAlert type="success" message={success} onDismiss={() => setSuccess('')} />

      {loading ? (
        <LoadingSpinner label="Loading bookmarks..." />
      ) : bookmarks.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No bookmarks yet"
          description="Save learning resources while browsing so you can quickly resume them anytime."
          action={
            <Link to="/learner/resources" className="btn btn-openpath btn-sm">
              Browse Courses
            </Link>
          }
        />
      ) : (
        <div className="row g-3">
          {bookmarks.map((item) => (
            <div key={item.id} className="col-md-6 col-xl-4">
              <ResourceCard
                resource={item}
                isBookmarked
                onToggleBookmark={handleRemove}
                onOpen={(r) => navigate(`/learner/resources/${r.id}`)}
                footerActions={
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-openpath btn-sm flex-grow-1"
                      onClick={() => navigate(`/learner/resources/${item.id}`)}
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      title="Remove bookmark"
                      onClick={() => handleRemove(item)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
