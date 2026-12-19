import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, History, Pencil, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import reviewerService from '../../services/reviewerService';
import { formatDate, getErrorMessage, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_REVIEW_HISTORY } from '../../utils/samplePreviewData';

const HISTORY_TABS = [
  { label: 'All', value: 'ALL' },
  { label: 'Approved', value: 'APPROVED' },
  { label: 'Changes Requested', value: 'CHANGES_REQUESTED' },
  { label: 'Rejected', value: 'REJECTED' },
];

export function ReviewerHistoryPage() {
  const { isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHistory = useCallback(async () => {
    if (isPreviewMode) {
      setHistory(SAMPLE_PREVIEW_REVIEW_HISTORY);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await reviewerService.getReviewHistory();
      setHistory(unwrapList(data, ['history', 'reviews', 'content', 'data']));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load review history.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const filtered = history.filter((item) => {
    const status = (item.status || item.decision || item.action || '').toUpperCase();
    return activeTab === 'ALL' || status === activeTab;
  });

  const renderStatusIcon = (status) => {
    if (status === 'APPROVED') {
      return (
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
          style={{ width: 38, height: 38, background: '#e7f8ef', color: '#24b47e' }}
        >
          <CheckCircle2 size={20} />
        </div>
      );
    }
    if (status === 'CHANGES_REQUESTED') {
      return (
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
          style={{ width: 38, height: 38, background: '#fff5e4', color: '#e69500' }}
        >
          <Pencil size={18} />
        </div>
      );
    }
    return (
      <div
        className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
        style={{ width: 38, height: 38, background: '#ffecef', color: '#dc3545' }}
      >
        <XCircle size={20} />
      </div>
    );
  };

  return (
    <div className="op-panel-card">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h4 className="fw-bold mb-1">Review History</h4>
          <p className="text-muted small mb-0">Audit log of your previous resource reviews.</p>
        </div>

        <div className="op-tab-pills">
          {HISTORY_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`op-tab-pill ${activeTab === tab.value ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadHistory} />

      {loading ? (
        <LoadingSpinner label="Loading review history..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={History}
          title="No review history found"
          description="Your completed reviews will appear here."
        />
      ) : (
        <div className="d-flex flex-column gap-2">
          {filtered.map((item, idx) => {
            const status = (item.status || item.decision || item.action || 'APPROVED').toUpperCase();
            const title = item.title || item.resourceTitle || item.resource?.title || 'Resource';
            const targetId = item.resourceId || item.resource?.id || item.id;
            const labelText =
              status === 'APPROVED'
                ? 'Approved'
                : status === 'CHANGES_REQUESTED'
                  ? 'Changes Requested'
                  : 'Rejected';
            const statusColor =
              status === 'APPROVED' ? '#198754' : status === 'CHANGES_REQUESTED' ? '#c27400' : '#c92a37';

            return (
              <div key={item.id || idx} className="op-resource-row flex-wrap">
                <div className="d-flex align-items-center gap-3">
                  {renderStatusIcon(status)}
                  <div>
                    <div className="fw-bold" style={{ color: '#181a42' }}>
                      {title} - <span style={{ color: statusColor }}>{labelText}</span>
                    </div>
                    <div className="small text-muted">
                      {formatDate(item.reviewedAt || item.updatedAt || item.createdAt)}
                      {(item.comment || item.feedback || item.reason) &&
                        ` • “${item.comment || item.feedback || item.reason}”`}
                    </div>
                  </div>
                </div>

                {targetId && (
                  <button
                    type="button"
                    className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1 ms-auto"
                    onClick={() => navigate(`/reviewer/resources/${targetId}`)}
                  >
                    View <ArrowRight size={14} />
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
