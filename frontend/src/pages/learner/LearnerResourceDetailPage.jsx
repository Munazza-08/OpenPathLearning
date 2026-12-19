import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, CheckCircle2, Gauge, Globe, Layers, User } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ResourceMediaViewer } from '../../components/ResourceMediaViewer';
import { StateAlert } from '../../components/StateAlert';
import { ResourceTypeBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import learnerService from '../../services/learnerService';
import resourceService from '../../services/resourceService';
import { formatDate, getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_RESOURCES } from '../../utils/samplePreviewData';

export function LearnerResourceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isPreviewMode } = useAuth();

  const [resource, setResource] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activityRecorded, setActivityRecorded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadResource = useCallback(async () => {
    if (isPreviewMode) {
      const found = SAMPLE_PREVIEW_RESOURCES.find((r) => String(r.id) === String(id)) || SAMPLE_PREVIEW_RESOURCES[0];
      setResource(found);
      setIsBookmarked(String(found.id) === '1');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const [detailData, bmData] = await Promise.all([
        resourceService.getResourceById(id),
        learnerService.getBookmarks().catch(() => []),
      ]);
      const normalized = normalizeResource(detailData?.resource || detailData?.data || detailData);
      setResource(normalized);

      const bmList = unwrapList(bmData, ['bookmarks', 'resources', 'content', 'data']);
      setIsBookmarked(bmList.some((b) => String(b.resourceId || b.id) === String(id)));

      // Record view in learning history automatically
      learnerService
        .recordHistory({ resourceId: Number(id) || id, action: 'VIEWED' })
        .then(() => setActivityRecorded(true))
        .catch(() => {});
    } catch (err) {
      setError(getErrorMessage(err, 'Could not fetch resource details.'));
    } finally {
      setLoading(false);
    }
  }, [id, isPreviewMode]);

  useEffect(() => {
    loadResource();
  }, [loadResource]);

  const handleToggleBookmark = async () => {
    if (!resource) return;
    try {
      if (!isPreviewMode) {
        if (isBookmarked) await learnerService.removeBookmark(resource.id);
        else await learnerService.addBookmark(resource.id);
      }
      setIsBookmarked((prev) => !prev);
      setFeedback(isBookmarked ? 'Removed from bookmarks.' : 'Saved to your bookmarks.');
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to update bookmark.'));
    }
  };

  const handleMarkCompleted = async () => {
    if (!resource) return;
    try {
      if (!isPreviewMode) {
        await learnerService.recordHistory({
          resourceId: resource.id,
          action: 'COMPLETED',
          completed: true,
        });
      }
      setActivityRecorded(true);
      setFeedback('Learning activity recorded in your history.');
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to record learning activity.'));
    }
  };

  if (loading) return <LoadingSpinner label="Loading resource details..." />;

  return (
    <div className="d-flex flex-column gap-3">
      <div>
        <button
          type="button"
          className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={15} /> Back
        </button>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadResource} />
      <StateAlert type="success" message={feedback} onDismiss={() => setFeedback('')} />

      {resource && (
        <div className="op-panel-card">
          <div className="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-3">
            <div>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <ResourceTypeBadge type={resource.type} />
                <span className="badge rounded-pill" style={{ background: '#ecebff', color: '#5346e0' }}>
                  {resource.topic}
                </span>
              </div>
              <h3 className="fw-bold mb-1">{resource.title}</h3>
              <p className="text-muted small mb-0">
                Shared by {resource.contributorName} • Published {formatDate(resource.createdAt)}
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className={`btn btn-sm d-inline-flex align-items-center gap-2 ${
                  isBookmarked ? 'btn-warning fw-bold' : 'btn-openpath-outline'
                }`}
                onClick={handleToggleBookmark}
              >
                <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>

              <button
                type="button"
                className="btn btn-sm btn-openpath d-inline-flex align-items-center gap-2"
                onClick={handleMarkCompleted}
              >
                <CheckCircle2 size={16} />
                {activityRecorded ? 'Activity Recorded' : 'Mark Completed'}
              </button>
            </div>
          </div>

          <div className="mb-4">
            <ResourceMediaViewer resource={resource} />
          </div>

          <div className="row g-3">
            <div className="col-lg-8">
              <h6 className="fw-bold">Description</h6>
              <p className="text-muted mb-0" style={{ lineHeight: 1.7 }}>
                {resource.description || 'No additional description provided for this resource.'}
              </p>
            </div>
            <div className="col-lg-4">
              <div className="rounded-4 p-3" style={{ background: '#f7f8ff', border: '1px solid #e4e7f9' }}>
                <h6 className="fw-bold mb-3">Resource Details</h6>
                <div className="d-flex flex-column gap-2 small">
                  <div className="d-flex justify-content-between">
                    <span className="text-muted d-inline-flex align-items-center gap-1">
                      <Globe size={14} /> Language
                    </span>
                    <span className="fw-semibold">{resource.language}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted d-inline-flex align-items-center gap-1">
                      <Layers size={14} /> Learning Level
                    </span>
                    <span className="fw-semibold">{resource.learningLevel}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted d-inline-flex align-items-center gap-1">
                      <Gauge size={14} /> Min Speed
                    </span>
                    <span className="fw-semibold">{resource.minInternetSpeed}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted d-inline-flex align-items-center gap-1">
                      <User size={14} /> Contributor
                    </span>
                    <span className="fw-semibold">{resource.contributorName}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
