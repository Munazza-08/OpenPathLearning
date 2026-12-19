import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, Clock, FileText, Play, UserPlus, Users, XCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { ResourceTypeBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import reviewerService from '../../services/reviewerService';
import { formatRelativeTime, getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import {
  SAMPLE_PREVIEW_PENDING,
  SAMPLE_PREVIEW_REVIEWER_DASHBOARD,
} from '../../utils/samplePreviewData';

export function ReviewerDashboardPage() {
  const { user, isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadOverview = useCallback(async () => {
    if (isPreviewMode) {
      setDashboard(SAMPLE_PREVIEW_REVIEWER_DASHBOARD);
      setPending(SAMPLE_PREVIEW_PENDING);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const [dashData, pendingData] = await Promise.all([
        reviewerService.getDashboard(),
        reviewerService.getPendingResources().catch(() => []),
      ]);
      setDashboard(dashData?.data || dashData);
      setPending(unwrapList(pendingData).map(normalizeResource).filter(Boolean));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load reviewer dashboard.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  if (loading) return <LoadingSpinner label="Loading reviewer overview..." />;

  const pendingCount = dashboard?.pendingCount ?? dashboard?.pendingResources ?? pending.length;
  const approvedCount = dashboard?.approvedCount ?? dashboard?.approvedResources ?? 0;
  const changesCount = dashboard?.changesRequestedCount ?? dashboard?.changesRequested ?? 0;
  const rejectedCount = dashboard?.rejectedCount ?? dashboard?.rejectedResources ?? 0;
  const contributorsCount = dashboard?.contributorsCount ?? dashboard?.totalContributors ?? 0;

  return (
    <div className="d-flex flex-column gap-4">
      <StateAlert type="danger" message={error} onRetry={loadOverview} />

      <div className="op-gradient-banner">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <h3 className="fw-bold mb-1">Welcome, {user?.name || 'Reviewer'}</h3>
            <p className="mb-0" style={{ color: '#e9e8ff' }}>
              Review incoming learning materials, guide contributors, and onboard new creators.
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <Link to="/reviewer/pending" className="btn btn-light fw-bold rounded-pill px-4" style={{ color: '#4d41e3' }}>
              Review Queue ({pendingCount})
            </Link>
            <Link
              to="/reviewer/contributors"
              className="btn btn-outline-light fw-semibold rounded-pill px-3 d-inline-flex align-items-center gap-1"
            >
              <UserPlus size={16} /> Create Contributor
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="row g-3">
        <div className="col-6 col-md">
          <div className="op-panel-card text-center py-3">
            <Clock size={22} className="mb-1" style={{ color: '#5c4df0' }} />
            <div className="fw-bold fs-3">{pendingCount}</div>
            <small className="text-muted fw-semibold">Pending</small>
          </div>
        </div>
        <div className="col-6 col-md">
          <div className="op-panel-card text-center py-3">
            <CheckCircle2 size={22} className="mb-1 text-success" />
            <div className="fw-bold fs-3">{approvedCount}</div>
            <small className="text-muted fw-semibold">Approved</small>
          </div>
        </div>
        <div className="col-6 col-md">
          <div className="op-panel-card text-center py-3">
            <ClipboardList size={22} className="mb-1 text-warning" />
            <div className="fw-bold fs-3">{changesCount}</div>
            <small className="text-muted fw-semibold">Changes Req.</small>
          </div>
        </div>
        <div className="col-6 col-md">
          <div className="op-panel-card text-center py-3">
            <XCircle size={22} className="mb-1 text-danger" />
            <div className="fw-bold fs-3">{rejectedCount}</div>
            <small className="text-muted fw-semibold">Rejected</small>
          </div>
        </div>
        <div className="col-12 col-md">
          <div className="op-panel-card text-center py-3">
            <Users size={22} className="mb-1" style={{ color: '#4652eb' }} />
            <div className="fw-bold fs-3">{contributorsCount}</div>
            <small className="text-muted fw-semibold">Contributors</small>
          </div>
        </div>
      </div>

      {/* Pending Queue Preview */}
      <div className="op-panel-card">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h5 className="fw-bold mb-0">Pending Resources</h5>
          <Link
            to="/reviewer/pending"
            className="fw-semibold d-inline-flex align-items-center gap-1"
            style={{ color: '#5c4df0', fontSize: '0.9rem' }}
          >
            View All <ArrowRight size={15} />
          </Link>
        </div>

        {pending.length === 0 ? (
          <EmptyState
            title="All caught up!"
            description="There are no pending resources waiting for review right now."
          />
        ) : (
          <div className="d-flex flex-column gap-2">
            {pending.slice(0, 5).map((item) => {
              const isPdf = item.type === 'PDF';
              return (
                <div key={item.id} className="op-resource-row flex-wrap">
                  <div className="d-flex align-items-center gap-3">
                    <div className={`op-thumb-badge ${isPdf ? 'op-thumb-pdf' : 'op-thumb-video'}`}>
                      {isPdf ? <FileText size={20} /> : <Play size={20} />}
                    </div>
                    <div>
                      <div className="fw-bold">{item.title}</div>
                      <div className="small text-muted">
                        By {item.contributorName} • {formatRelativeTime(item.createdAt)}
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
    </div>
  );
}
