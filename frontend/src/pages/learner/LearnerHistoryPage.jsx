import { useCallback, useEffect, useState } from 'react';
import { ChevronRight, FileText, History, Play } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import learnerService from '../../services/learnerService';
import { formatDate, getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_RESOURCES } from '../../utils/samplePreviewData';

const HISTORY_TABS = ['All', 'Videos', 'PDFs'];

export function LearnerHistoryPage() {
  const { isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('All');
  const [historyItems, setHistoryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHistory = useCallback(async () => {
    if (isPreviewMode) {
      setHistoryItems(
        SAMPLE_PREVIEW_RESOURCES.map((r, idx) => ({
          id: idx + 1,
          resource: r,
          accessedAt: r.createdAt,
        }))
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await learnerService.getHistory();
      const list = unwrapList(data, ['history', 'activities', 'content', 'data']);
      setHistoryItems(list);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load learning history.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const filtered = historyItems.filter((entry) => {
    const res = normalizeResource(entry.resource || entry);
    if (!res) return false;
    if (activeTab === 'Videos') return res.type === 'VIDEO';
    if (activeTab === 'PDFs') return res.type === 'PDF';
    return true;
  });

  return (
    <div className="op-panel-card">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <h4 className="fw-bold mb-1">My History</h4>
          <p className="text-muted small mb-0">Recently opened videos and PDF study materials.</p>
        </div>

        <div className="op-tab-pills">
          {HISTORY_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`op-tab-pill ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadHistory} />

      {loading ? (
        <LoadingSpinner label="Loading learning history..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={History}
          title="No learning history recorded"
          description="Resources you open or complete will appear here automatically."
          action={
            <Link to="/learner/resources" className="btn btn-openpath btn-sm">
              Browse Courses
            </Link>
          }
        />
      ) : (
        <div className="d-flex flex-column gap-2">
          {filtered.map((entry, idx) => {
            const res = normalizeResource(entry.resource || entry);
            const dateVal = entry.accessedAt || entry.watchedAt || entry.createdAt || res.createdAt;
            const isPdf = res.type === 'PDF';

            return (
              <div
                key={entry.id || `${res.id}-${idx}`}
                role="button"
                tabIndex={0}
                className="op-resource-row"
                onClick={() => navigate(`/learner/resources/${res.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(`/learner/resources/${res.id}`);
                }}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className={`op-thumb-badge ${isPdf ? 'op-thumb-pdf' : 'op-thumb-video'}`}>
                    {isPdf ? <FileText size={20} /> : <Play size={20} />}
                  </div>
                  <div>
                    <div className="fw-bold" style={{ color: '#181a42' }}>
                      {res.title}
                    </div>
                    <div className="small text-muted">
                      {isPdf ? 'Opened' : 'Watched'} on {formatDate(dateVal)} • {res.topic}
                    </div>
                  </div>
                </div>

                <ChevronRight size={18} className="text-muted" />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
