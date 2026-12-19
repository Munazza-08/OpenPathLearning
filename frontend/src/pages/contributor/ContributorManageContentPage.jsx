import { useCallback, useEffect, useState } from 'react';
import { Eye, FileText, FolderKanban, Pencil, Play, Plus, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import contributorService from '../../services/contributorService';
import { getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD } from '../../utils/samplePreviewData';

const TYPE_TABS = ['All', 'Videos', 'PDFs'];
const STATUS_FILTERS = ['ALL', 'PENDING', 'APPROVED', 'CHANGES_REQUESTED', 'REJECTED'];

export function ContributorManageContentPage() {
  const { isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [typeTab, setTypeTab] = useState('All');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const loadMyResources = useCallback(async () => {
    if (isPreviewMode) {
      setResources(SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD.recentContributions);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await contributorService.getMyResources();
      setResources(unwrapList(data).map(normalizeResource).filter(Boolean));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load your submitted resources.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadMyResources();
  }, [loadMyResources]);

  const handleDelete = async (resource) => {
    const confirmed = window.confirm(`Delete "${resource.title}"? This action cannot be undone.`);
    if (!confirmed) return;

    setError('');
    setSuccess('');
    setDeletingId(resource.id);
    try {
      if (!isPreviewMode) {
        await contributorService.deleteResource(resource.id);
      }
      setResources((prev) => prev.filter((item) => item.id !== resource.id));
      setSuccess(`Deleted "${resource.title}".`);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not delete submission. It may be locked after approval.'));
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = resources.filter((item) => {
    const matchesType =
      typeTab === 'All' ||
      (typeTab === 'Videos' && item.type === 'VIDEO') ||
      (typeTab === 'PDFs' && item.type === 'PDF');
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchesType && matchesStatus;
  });

  return (
    <div className="op-panel-card">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div>
          <h4 className="fw-bold mb-1">My Contributions</h4>
          <p className="text-muted small mb-0">
            Track pending, approved, changes-requested, and rejected submissions.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link to="/contributor/upload-video" className="btn btn-openpath btn-sm d-inline-flex align-items-center gap-1">
            <Plus size={15} /> Video
          </Link>
          <Link to="/contributor/upload-pdf" className="btn btn-openpath-outline btn-sm d-inline-flex align-items-center gap-1">
            <Plus size={15} /> PDF
          </Link>
        </div>
      </div>

      {/* Filters matching Image 4 */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div className="op-tab-pills">
          {TYPE_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`op-tab-pill ${typeTab === tab ? 'active' : ''}`}
              onClick={() => setTypeTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="d-flex flex-wrap gap-1">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              className={`op-pill-toggle py-1 px-2 ${statusFilter === st ? 'active' : ''}`}
              style={{ fontSize: '0.77rem' }}
              onClick={() => setStatusFilter(st)}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadMyResources} />
      <StateAlert type="success" message={success} onDismiss={() => setSuccess('')} />

      {loading ? (
        <LoadingSpinner label="Loading your submissions..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No submissions match your filter"
          description="Upload a new resource or switch filters to see other submissions."
        />
      ) : (
        <div className="d-flex flex-column gap-2">
          {filtered.map((item) => {
            const isPdf = item.type === 'PDF';
            const canEditOrDelete = item.status !== 'APPROVED';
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
                      {item.learningLevel} • {item.minInternetSpeed} • {item.language}
                    </div>
                    {item.reviewerComment && (
                      <div className="small mt-1" style={{ color: '#a55b00' }}>
                        Reviewer note: “{item.reviewerComment}”
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-2 ms-auto">
                  <StatusBadge status={item.status} />

                  <button
                    type="button"
                    className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1"
                    onClick={() => navigate(`/contributor/resources/${item.id}`)}
                  >
                    {canEditOrDelete ? <Pencil size={14} /> : <Eye size={14} />}
                    {canEditOrDelete ? 'Edit' : 'View'}
                  </button>

                  {canEditOrDelete && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                      disabled={deletingId === item.id}
                      onClick={() => handleDelete(item)}
                    >
                      <Trash2 size={14} />
                      {deletingId === item.id ? '...' : 'Delete'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
