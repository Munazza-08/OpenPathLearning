import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProfileView } from '../../components/ProfileView';
import { useAuth } from '../../hooks/useAuth';
import reviewerService from '../../services/reviewerService';
import { SAMPLE_PREVIEW_REVIEWER_DASHBOARD } from '../../utils/samplePreviewData';

export function ReviewerProfilePage() {
  const { isPreviewMode } = useAuth();
  const [stats, setStats] = useState({ pending: 0, approved: 0, contributors: 0 });

  useEffect(() => {
    if (isPreviewMode) {
      setStats({
        pending: SAMPLE_PREVIEW_REVIEWER_DASHBOARD.pendingCount,
        approved: SAMPLE_PREVIEW_REVIEWER_DASHBOARD.approvedCount,
        contributors: SAMPLE_PREVIEW_REVIEWER_DASHBOARD.contributorsCount,
      });
      return;
    }

    reviewerService
      .getDashboard()
      .then((data) => {
        const d = data?.data || data;
        setStats({
          pending: d?.pendingCount ?? d?.pendingResources ?? 0,
          approved: d?.approvedCount ?? d?.approvedResources ?? 0,
          contributors: d?.contributorsCount ?? d?.totalContributors ?? 0,
        });
      })
      .catch(() => {});
  }, [isPreviewMode]);

  return (
    <ProfileView>
      <div className="op-panel-card h-100 d-flex flex-column justify-content-between gap-4">
        <div>
          <h5 className="fw-bold mb-3">Moderation Summary</h5>
          <div className="row g-3">
            <div className="col-4">
              <div className="op-stat-tile">
                <Clock size={20} className="mb-1" style={{ color: '#5c4df0' }} />
                <div className="fw-bold fs-4">{stats.pending}</div>
                <small className="text-muted">Pending</small>
              </div>
            </div>
            <div className="col-4">
              <div className="op-stat-tile">
                <CheckCircle2 size={20} className="mb-1 text-success" />
                <div className="fw-bold fs-4">{stats.approved}</div>
                <small className="text-muted">Approved</small>
              </div>
            </div>
            <div className="col-4">
              <div className="op-stat-tile">
                <Users size={20} className="mb-1" style={{ color: '#4652eb' }} />
                <div className="fw-bold fs-4">{stats.contributors}</div>
                <small className="text-muted">Contributors</small>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link
            to="/reviewer/pending"
            className="btn btn-openpath flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2"
          >
            Open Pending Queue <ArrowRight size={16} />
          </Link>
          <Link to="/reviewer/contributors" className="btn btn-openpath-outline">
            Manage Contributors
          </Link>
        </div>
      </div>
    </ProfileView>
  );
}
