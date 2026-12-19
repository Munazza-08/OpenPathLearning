import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ResourceMediaViewer } from '../../components/ResourceMediaViewer';
import { StateAlert } from '../../components/StateAlert';
import { ResourceTypeBadge, StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import contributorService from '../../services/contributorService';
import { INTERNET_SPEEDS, LANGUAGES, LEARNING_LEVELS, TOPICS } from '../../utils/constants';
import { formatDate, getErrorMessage, normalizeResource } from '../../utils/formatters';
import { SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD } from '../../utils/samplePreviewData';

export function ContributorResourceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isPreviewMode } = useAuth();

  const [resource, setResource] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    topic: TOPICS[0],
    language: LANGUAGES[0],
    learningLevel: 'MEDIUM',
    minInternetSpeed: '5 Mbps',
    videoUrl: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadSubmission = useCallback(async () => {
    if (isPreviewMode) {
      const found =
        SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD.recentContributions.find((r) => String(r.id) === String(id)) ||
        SAMPLE_PREVIEW_CONTRIBUTOR_DASHBOARD.recentContributions[0];
      setResource(found);
      setForm({
        title: found.title,
        description: found.description || '',
        topic: found.topic || TOPICS[0],
        language: found.language || LANGUAGES[0],
        learningLevel: found.learningLevel || 'MEDIUM',
        minInternetSpeed: found.minInternetSpeed || '5 Mbps',
        videoUrl: found.videoUrl || '',
      });
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await contributorService.getMyResourceById(id);
      const normalized = normalizeResource(data?.resource || data?.data || data);
      setResource(normalized);
      if (normalized) {
        setForm({
          title: normalized.title,
          description: normalized.description,
          topic: normalized.topic,
          language: normalized.language,
          learningLevel: normalized.learningLevel,
          minInternetSpeed: normalized.minInternetSpeed,
          videoUrl: normalized.videoUrl,
        });
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load submission details.'));
    } finally {
      setLoading(false);
    }
  }, [id, isPreviewMode]);

  useEffect(() => {
    loadSubmission();
  }, [loadSubmission]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isPreviewMode) {
      setSuccess('Sample UI Preview: Changes validated locally.');
      return;
    }

    setSaving(true);
    try {
      const updated = await contributorService.updateResource(id, {
        title: form.title.trim(),
        description: form.description.trim(),
        topic: form.topic,
        language: form.language,
        learningLevel: form.learningLevel,
        minInternetSpeed: form.minInternetSpeed,
        videoUrl: resource?.type === 'VIDEO' ? form.videoUrl.trim() : undefined,
      });
      const normalized = normalizeResource(updated?.resource || updated?.data || updated) || {
        ...resource,
        ...form,
      };
      setResource(normalized);
      setSuccess('Submission updated successfully.');
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to update submission.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${resource?.title}" permanently?`)) return;
    if (isPreviewMode) {
      navigate('/contributor/resources');
      return;
    }
    try {
      await contributorService.deleteResource(id);
      navigate('/contributor/resources', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not delete submission.'));
    }
  };

  if (loading) return <LoadingSpinner label="Loading submission..." />;

  const isEditable = resource?.status !== 'APPROVED';

  return (
    <div className="d-flex flex-column gap-3">
      <div>
        <button
          type="button"
          className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1"
          onClick={() => navigate('/contributor/resources')}
        >
          <ArrowLeft size={15} /> Back to My Content
        </button>
      </div>

      <StateAlert type="danger" message={error} onRetry={loadSubmission} />
      <StateAlert type="success" message={success} onDismiss={() => setSuccess('')} />

      {resource && (
        <div className="row g-4">
          <div className="col-lg-7">
            <div className="op-panel-card h-100">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <ResourceTypeBadge type={resource.type} />
                <StatusBadge status={resource.status} />
                <small className="text-muted ms-auto">Submitted {formatDate(resource.createdAt)}</small>
              </div>

              <h4 className="fw-bold mb-3">{resource.title}</h4>
              <ResourceMediaViewer resource={resource} />

              {resource.reviewerComment && (
                <div
                  className="mt-3 p-3 rounded-3"
                  style={{ background: '#fff7e6', border: '1px solid #f7d694', color: '#7a4900' }}
                >
                  <strong>Reviewer Feedback:</strong> {resource.reviewerComment}
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-5">
            <form className="op-panel-card" onSubmit={handleUpdate}>
              <h5 className="fw-bold mb-1">Edit Submission</h5>
              <p className="text-muted small mb-3">
                {isEditable
                  ? 'Update details or address reviewer feedback below.'
                  : 'Approved submissions cannot be edited directly.'}
              </p>

              <div className="mb-3">
                <label className="form-label fw-semibold small">Title</label>
                <input
                  type="text"
                  className="form-control op-input"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  disabled={!isEditable}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold small">Description</label>
                <textarea
                  rows={3}
                  className="form-control op-input"
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  disabled={!isEditable}
                />
              </div>

              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label fw-semibold small">Topic</label>
                  <select
                    className="form-select op-input"
                    value={form.topic}
                    onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                    disabled={!isEditable}
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label fw-semibold small">Language</label>
                  <select
                    className="form-select op-input"
                    value={form.language}
                    onChange={(e) => setForm((p) => ({ ...p, language: e.target.value }))}
                    disabled={!isEditable}
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label fw-semibold small">Level</label>
                  <select
                    className="form-select op-input"
                    value={form.learningLevel}
                    onChange={(e) => setForm((p) => ({ ...p, learningLevel: e.target.value }))}
                    disabled={!isEditable}
                  >
                    {LEARNING_LEVELS.map((lvl) => (
                      <option key={lvl.value} value={lvl.value}>
                        {lvl.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label fw-semibold small">Min Internet Speed</label>
                  <select
                    className="form-select op-input"
                    value={form.minInternetSpeed}
                    onChange={(e) => setForm((p) => ({ ...p, minInternetSpeed: e.target.value }))}
                    disabled={!isEditable}
                  >
                    {INTERNET_SPEEDS.map((sp) => (
                      <option key={sp.value} value={sp.value}>
                        {sp.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {resource.type === 'VIDEO' && (
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Video URL</label>
                  <input
                    type="url"
                    className="form-control op-input"
                    value={form.videoUrl}
                    onChange={(e) => setForm((p) => ({ ...p, videoUrl: e.target.value }))}
                    disabled={!isEditable}
                  />
                </div>
              )}

              {isEditable && (
                <div className="d-flex gap-2 mt-4">
                  <button
                    type="submit"
                    className="btn btn-openpath flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2"
                    disabled={saving}
                  >
                    <Save size={16} />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger d-inline-flex align-items-center gap-1"
                    onClick={handleDelete}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
