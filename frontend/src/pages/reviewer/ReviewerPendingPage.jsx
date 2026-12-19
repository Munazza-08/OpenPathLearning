import { useCallback, useEffect, useState } from 'react';
import { ClipboardCheck, FileText, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { ResourceTypeBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import reviewerService from '../../services/reviewerService';
import { formatRelativeTime, getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_PENDING } from '../../utils/samplePreviewData';

export function ReviewerPendingPage() {
  const { isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [pending, setPending] = useState([]);
  const [filterType, setFilterType] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPending = useCallback(async () => {
    if (isPreviewMode) {
      setPending(SAMPLE_PREVIEW_PENDING);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await reviewerService.getPendingResources();
      setPending(unwrapList(data).map(normalizeResource).filter(Boolean));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load pending resources.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadPending();
  }, [loadPending]);

  const filtered = pending.filter((item) => filterType === 'ALL' || item.type === filterType);

  return (
    <div className="op-panel-card">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h4 className="fw-bold mb-1">Pending Resources</h4>
          <p className="text-muted small mb-0">
            Inspect submissions and approve, reject, or request corrections.
          </p>
        </div>

        <div className="op-tab-pills">
          {['ALL', 'VIDEO', 'PDF'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`op-tab-pill ${filterType === tab ? 'active' : ''}`}
              onClick={() => setFilterType(tab)}
            >
              {tab === 'ALL' ? 'All' : tab === 'VIDEO' ? 'Videos' : 'PDFs'}
            </button>
          ))}
        </div>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadPending} />

      {loading ? (
        <LoadingSpinner label="Fetching pending resources..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No pending submissions"
          description="All submitted learning resources have been reviewed."
        />
      ) : (
        <div className="d-flex flex-column gap-2">
          {filtered.map((item) => {
            const isPdf = item.type === 'PDF';
            return (
              <div key={item.id} className="op-resource-row flex-wrap">
                <div className="d-flex align-items-center gap-3">
                  <div className={`op-thumb-badge ${isPdf ? 'op-thumb-pdf' : 'op-thumb-video'}`}>
                    {isPdf ? <FileText size={20} /> : <Play size={20} />}
                  </div>
                  <div>
                    <div className="fw-bold" style={{ color: '#181a42' }}>
                      {item.title}
                    </div>
                    <div className="small text-muted">
                      By {item.contributorName} • {formatRelativeTime(item.createdAt)} • {item.topic}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 ms-auto">
                  <ResourceTypeBadge type={item.type} />
                  <button
                    type="button"
                    className="btn btn-openpath btn-sm px-3"
                    onClick={() => navigate(`/reviewer/resources/${item.id}`)}
                  >
                    Review
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
