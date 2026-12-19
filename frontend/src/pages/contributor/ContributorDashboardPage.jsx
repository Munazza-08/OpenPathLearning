import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Clock, FileText, Pencil, Play, PlusCircle, UploadCloud } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import contributorService from '../../services/contributorService';
import { formatDate, getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD } from '../../utils/samplePreviewData';

export function ContributorDashboardPage() {
  const { user, isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [recentList, setRecentList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    if (isPreviewMode) {
      setDashboard(SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD);
      setRecentList(SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD.recentContributions);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const [dashData, myResData] = await Promise.all([
        contributorService.getDashboard(),
        contributorService.getMyResources().catch(() => []),
      ]);
      const payload = dashData?.data || dashData;
      setDashboard(payload);
      const fromDash = unwrapList(payload?.recentContributions || payload?.recentResources);
      const fromList = unwrapList(myResData);
      const merged = (fromDash.length > 0 ? fromDash : fromList).map(normalizeResource).filter(Boolean);
      setRecentList(merged.slice(0, 5));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load contributor dashboard.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) return <LoadingSpinner label="Loading contributor dashboard..." />;

  const uploadedVideos = dashboard?.uploadedVideos ?? dashboard?.videoCount ?? 0;
  const uploadedPdfs = dashboard?.uploadedPdfs ?? dashboard?.pdfCount ?? 0;
  const pendingUpdates = dashboard?.pendingUpdates ?? dashboard?.pendingCount ?? 0;

  return (
    <div className="d-flex flex-column gap-4">
      <StateAlert type="danger" message={error} onRetry={loadDashboard} />

      {/* Welcome Banner matching Reference Image 4 (Contributor 1. Home) */}
      <div className="op-banner-soft">
        <div className="row align-items-center g-3">
          <div className="col-md-8">
            <h3 className="fw-bold mb-2">Welcome, {user?.name || 'Contributor'}!</h3>
            <p className="mb-3" style={{ color: '#393d6b' }}>
              Share Knowledge, Build a Better Learning Community! Upload curated videos or PDF guides for learners.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/contributor/upload-video" className="btn btn-openpath btn-sm d-inline-flex align-items-center gap-2">
                <PlusCircle size={16} /> Upload Video
              </Link>
              <Link to="/contributor/upload-pdf" className="btn btn-openpath-outline btn-sm d-inline-flex align-items-center gap-2">
                <FileText size={16} /> Upload PDF
              </Link>
            </div>
          </div>
          <div className="col-md-4 d-none d-md-flex justify-content-end">
            <div
              className="rounded-4 p-3 bg-white bg-opacity-75 d-flex align-items-center gap-3 shadow-sm"
            >
              <UploadCloud size={44} style={{ color: '#5c4df0' }} />
              <div>
                <div className="fw-bold small">Creator Studio</div>
                <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                  Multipart & URL Uploads
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 KPI Stat Cards */}
      <div className="row g-3">
        <div className="col-md-4">
          <div className="op-panel-card text-center py-3">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
              style={{ width: 46, height: 46, background: '#ecebff', color: '#5c4df0' }}
            >
              <Play size={22} />
            </div>
            <div className="small text-muted fw-semibold">Uploaded Videos</div>
            <div className="fw-bold fs-2" style={{ color: '#181a42' }}>
              {uploadedVideos}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="op-panel-card text-center py-3">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
              style={{ width: 46, height: 46, background: '#ffe9ec', color: '#dc3545' }}
            >
              <FileText size={22} />
            </div>
            <div className="small text-muted fw-semibold">Uploaded PDFs</div>
            <div className="fw-bold fs-2" style={{ color: '#181a42' }}>
              {uploadedPdfs}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="op-panel-card text-center py-3">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
              style={{ width: 46, height: 46, background: '#eef1ff', color: '#4652eb' }}
            >
              <Clock size={22} />
            </div>
            <div className="small text-muted fw-semibold">Pending Updates</div>
            <div className="fw-bold fs-2" style={{ color: '#181a42' }}>
              {pendingUpdates}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Contributions */}
      <div className="op-panel-card">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h5 className="fw-bold mb-0">Recent Contributions</h5>
          <Link
            to="/contributor/resources"
            className="fw-semibold d-inline-flex align-items-center gap-1"
            style={{ color: '#5c4df0', fontSize: '0.9rem' }}
          >
            View All <ArrowRight size={15} />
          </Link>
        </div>

        {recentList.length === 0 ? (
          <EmptyState
            title="No contributions yet"
            description="Upload your first video tutorial or PDF guide to share with learners."
            action={
              <Link to="/contributor/upload-video" className="btn btn-openpath btn-sm">
                Upload Resource
              </Link>
            }
          />
        ) : (
          <div className="d-flex flex-column gap-2">
            {recentList.map((item) => {
              const isPdf = item.type === 'PDF';
              return (
                <div key={item.id} className="op-resource-row">
                  <div className="d-flex align-items-center gap-3">
                    <div className={`op-thumb-badge ${isPdf ? 'op-thumb-pdf' : 'op-thumb-video'}`}>
                      {isPdf ? <FileText size={20} /> : <Play size={20} />}
                    </div>
                    <div>
                      <div className="fw-bold" style={{ color: '#181a42' }}>
                        {item.title}
                      </div>
                      <div className="small text-muted">
                        Uploaded on {formatDate(item.createdAt)} • {item.topic}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <StatusBadge status={item.status} />
                    <button
                      type="button"
                      className="btn btn-sm btn-light border rounded-circle p-2"
                      title="View or Edit Submission"
                      onClick={() => navigate(`/contributor/resources/${item.id}`)}
                    >
                      <Pencil size={15} style={{ color: '#5c4df0' }} />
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
