import { useEffect, useState } from 'react';
import { ArrowRight, Clock, FileText, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProfileView } from '../../components/ProfileView';
import { useAuth } from '../../hooks/useAuth';
import contributorService from '../../services/contributorService';
import { SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD } from '../../utils/samplePreviewData';

export function ContributorProfilePage() {
  const { isPreviewMode } = useAuth();
  const [stats, setStats] = useState({ videos: 0, pdfs: 0, pending: 0 });

  useEffect(() => {
    if (isPreviewMode) {
      setStats({
        videos: SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD.uploadedVideos,
        pdfs: SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD.uploadedPdfs,
        pending: SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD.pendingUpdates,
      });
      return;
    }

    contributorService
      .getDashboard()
      .then((data) => {
        const d = data?.data || data;
        setStats({
          videos: d?.uploadedVideos ?? d?.videoCount ?? 0,
          pdfs: d?.uploadedPdfs ?? d?.pdfCount ?? 0,
          pending: d?.pendingUpdates ?? d?.pendingCount ?? 0,
        });
      })
      .catch(() => {});
  }, [isPreviewMode]);

  return (
    <ProfileView>
      <div className="op-panel-card h-100 d-flex flex-column justify-content-between gap-4">
        <div>
          <h5 className="fw-bold mb-3">Contribution Summary</h5>
          <div className="row g-3">
            <div className="col-4">
              <div className="op-stat-tile">
                <Play size={20} className="mb-1" style={{ color: '#5c4df0' }} />
                <div className="fw-bold fs-4">{stats.videos}</div>
                <small className="text-muted">Videos</small>
              </div>
            </div>
            <div className="col-4">
              <div className="op-stat-tile">
                <FileText size={20} className="mb-1 text-danger" />
                <div className="fw-bold fs-4">{stats.pdfs}</div>
                <small className="text-muted">PDFs</small>
              </div>
            </div>
            <div className="col-4">
              <div className="op-stat-tile">
                <Clock size={20} className="mb-1 text-warning" />
                <div className="fw-bold fs-4">{stats.pending}</div>
                <small className="text-muted">Pending</small>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link
            to="/contributor/upload-video"
            className="btn btn-openpath flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2"
          >
            Upload Now <ArrowRight size={16} />
          </Link>
          <Link to="/contributor/resources" className="btn btn-openpath-outline">
            Manage Content
          </Link>
        </div>
      </div>
    </ProfileView>
  );
}
