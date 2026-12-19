import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Check, Pencil, X } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ResourceMediaViewer } from '../../components/ResourceMediaViewer';
import { StateAlert } from '../../components/StateAlert';
import { ResourceTypeBadge, StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import reviewerService from '../../services/reviewerService';
import { formatRelativeTime, getErrorMessage, normalizeResource } from '../../utils/formatters';
import { SAMPLE_PREVIEW_PENDING } from '../../utils/samplePreviewData';

export function ReviewerResourceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isPreviewMode } = useAuth();

  const [resource, setResource] = useState(null);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadDetail = useCallback(async () => {
    if (isPreviewMode) {
      const found = SAMPLE_PREVIEW_PENDING.find((r) => String(r.id) === String(id)) || SAMPLE_PREVIEW_PENDING[0];
      setResource(found);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await reviewerService.getResourceForReview(id);
      setResource(normalizeResource(data?.resource || data?.data || data));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load resource details for review.'));
    } finally {
      setLoading(false);
    }
  }, [id, isPreviewMode]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const handleDecision = async (actionType) => {
    setError('');
    setSuccess('');

    if ((actionType === 'REJECT' || actionType === 'CHANGES') && !comment.trim()) {
      setError('Please enter feedback or a reason before rejecting or requesting changes.');
      return;
    }

    const payload = {
      comment: comment.trim(),
      feedback: comment.trim(),
      reason: comment.trim(),
    };

    if (isPreviewMode) {
      const nextStatus =
        actionType === 'APPROVE'
          ? 'APPROVED'
          : actionType === 'CHANGES'
            ? 'CHANGES_REQUESTED'
            : 'REJECTED';
      setResource((prev) => ({ ...prev, status: nextStatus, reviewerComment: comment.trim() }));
      setSuccess(`Sample UI Preview: Marked as ${nextStatus.replace('_', ' ')}.`);
      return;
    }

    setActing(actionType);
    try {
      if (actionType === 'APPROVE') {
        await reviewerService.approveResource(id, payload);
        setResource((prev) => ({ ...prev, status: 'APPROVED' }));
        setSuccess('Resource approved and published for learners.');
      } else if (actionType === 'CHANGES') {
        await reviewerService.requestChanges(id, payload);
        setResource((prev) => ({ ...prev, status: 'CHANGES_REQUESTED' }));
        setSuccess('Requested corrections from the contributor.');
      } else {
        await reviewerService.rejectResource(id, payload);
        setResource((prev) => ({ ...prev, status: 'REJECTED' }));
        setSuccess('Resource rejected.');
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Could not complete review action.'));
    } finally {
      setActing('');
    }
  };

  if (loading) return <LoadingSpinner label="Loading resource for review..." />;

  return (
    <div className="d-flex flex-column gap-3">
      <div>
        <button
          type="button"
          className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1"
          onClick={() => navigate('/reviewer/pending')}
        >
          <ArrowLeft size={15} /> Back to Pending Queue
        </button>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadDetail} />
      <StateAlert
        type="success"
        message={success}
        actionLabel="View Review History"
        onAction={() => navigate('/reviewer/history')}
      />

      {resource && (
        <div className="row g-4">
          {/* Left Preview + Details Column matching Image 4 (Reviewer 2. Review Details) */}
          <div className="col-lg-7">
            <div className="op-panel-card h-100">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <ResourceTypeBadge type={resource.type} />
                <StatusBadge status={resource.status} />
                <span className="badge rounded-pill" style={{ background: '#ecebff', color: '#5346e0' }}>
                  {resource.topic}
                </span>
              </div>

              <div className="mb-3">
                <ResourceMediaViewer resource={resource} />
              </div>

              <h4 className="fw-bold mb-1">{resource.title}</h4>
              <p className="small text-muted mb-3">
                By {resource.contributorName} • {formatRelativeTime(resource.createdAt)}
              </p>

              <p className="text-muted mb-3">{resource.description || 'No description provided.'}</p>

              <div className="row g-2 small">
                <div className="col-4">
                  <div className="op-stat-tile py-2">
                    <div className="text-muted">Language</div>
                    <div className="fw-bold">{resource.language}</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="op-stat-tile py-2">
                    <div className="text-muted">Level</div>
                    <div className="fw-bold">{resource.learningLevel}</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="op-stat-tile py-2">
                    <div className="text-muted">Min Speed</div>
                    <div className="fw-bold">{resource.minInternetSpeed}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Choose Action Column */}
          <div className="col-lg-5">
            <div className="op-panel-card">
              <h5 className="fw-bold mb-2">Choose Action</h5>
              <p className="small text-muted mb-3">
                Review quality, accuracy, and bandwidth suitability before taking action.
              </p>

              <div className="mb-3">
                <label className="form-label fw-semibold small">
                  Reviewer Comments / Feedback
                </label>
                <textarea
                  rows={4}
                  className="form-control op-input"
                  placeholder="Add approval notes, correction instructions, or rejection reason..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <div className="d-grid gap-2">
                <button
                  type="button"
                  className="btn op-action-approve d-flex align-items-center justify-content-center gap-2"
                  disabled={Boolean(acting)}
                  onClick={() => handleDecision('APPROVE')}
                >
                  <span>{acting === 'APPROVE' ? 'Approving...' : 'Approve'}</span>
                  <Check size={18} />
                </button>

                <button
                  type="button"
                  className="btn op-action-changes d-flex align-items-center justify-content-center gap-2"
                  disabled={Boolean(acting)}
                  onClick={() => handleDecision('CHANGES')}
                >
                  <span>{acting === 'CHANGES' ? 'Sending...' : 'Request Changes'}</span>
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  className="btn op-action-reject d-flex align-items-center justify-content-center gap-2"
                  disabled={Boolean(acting)}
                  onClick={() => handleDecision('REJECT')}
                >
                  <span>{acting === 'REJECT' ? 'Rejecting...' : 'Reject'}</span>
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
