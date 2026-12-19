import { useCallback, useEffect, useState } from 'react';
import { Mail, UserPlus, Users } from 'lucide-react';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import reviewerService from '../../services/reviewerService';
import { formatDate, getErrorMessage, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_CONTRIBUTORS } from '../../utils/samplePreviewData';

export function ReviewerContributorsPage() {
  const { isPreviewMode } = useAuth();

  const [contributors, setContributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');

  const loadContributors = useCallback(async () => {
    if (isPreviewMode) {
      setContributors(SAMPLE_PREVIEW_CONTRIBUTORS);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await reviewerService.getContributors();
      setContributors(unwrapList(data, ['contributors', 'users', 'content', 'data']));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load contributors list.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadContributors();
  }, [loadContributors]);

  const handleCreateContributor = async (e) => {
    e.preventDefault();
    setCreateError('');
    setCreateSuccess('');

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setCreateError('Name, email, and initial password are required.');
      return;
    }

    if (form.password.length < 6) {
      setCreateError('Password must be at least 6 characters.');
      return;
    }

    if (isPreviewMode) {
      const created = {
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.trim(),
        totalSubmissions: 0,
        approvedCount: 0,
        createdAt: new Date().toISOString(),
      };
      setContributors((prev) => [created, ...prev]);
      setCreateSuccess(`Sample UI Preview: Added contributor "${created.name}".`);
      setForm({ name: '', email: '', password: '' });
      return;
    }

    setCreating(true);
    try {
      const responseData = await reviewerService.createContributor({
        name: form.name.trim(),
        fullName: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      setCreateSuccess(`Contributor account created for ${form.email.trim()}.`);
      setForm({ name: '', email: '', password: '' });
      const created = responseData?.contributor || responseData?.user || responseData?.data;
      if (created?.email) {
        setContributors((prev) => [created, ...prev]);
      } else {
        loadContributors();
      }
    } catch (err) {
      setCreateError(getErrorMessage(err, 'Failed to create contributor account.'));
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="row g-4">
      {/* Contributor List */}
      <div className="col-lg-7">
        <div className="op-panel-card h-100">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
              <h5 className="fw-bold mb-1">Contributors</h5>
              <p className="text-muted small mb-0">Accounts authorized to upload learning resources.</p>
            </div>
            <span className="badge rounded-pill" style={{ background: '#ecebff', color: '#5346e0' }}>
              {contributors.length} total
            </span>
          </div>

          <StateAlert type="danger" message={error} onRetry={loadContributors} />

          {loading ? (
            <LoadingSpinner label="Loading contributors..." />
          ) : contributors.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No contributors yet"
              description="Use the form on the right to create your first contributor account."
            />
          ) : (
            <div className="d-flex flex-column gap-2">
              {contributors.map((c, idx) => (
                <div key={c.id || c.email || idx} className="op-resource-row flex-wrap">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                      style={{
                        width: 42,
                        height: 42,
                        background: 'linear-gradient(135deg, #5c4df0 0%, #7d72ff 100%)',
                      }}
                    >
                      {(c.name || c.fullName || 'C').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="fw-bold" style={{ color: '#181a42' }}>
                        {c.name || c.fullName || 'Contributor'}
                      </div>
                      <div className="small text-muted d-flex align-items-center gap-1">
                        <Mail size={13} /> {c.email}
                      </div>
                    </div>
                  </div>

                  <div className="text-end ms-auto small">
                    {c.totalSubmissions !== undefined && (
                      <div className="fw-semibold" style={{ color: '#5c4df0' }}>
                        {c.totalSubmissions} submissions
                      </div>
                    )}
                    <div className="text-muted">Joined {formatDate(c.createdAt)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create Contributor Form (API 29: POST /api/reviewer/contributors) */}
      <div className="col-lg-5">
        <form className="op-panel-card" onSubmit={handleCreateContributor} noValidate>
          <div className="d-flex align-items-center gap-2 mb-2">
            <div
              className="rounded-3 d-inline-flex align-items-center justify-content-center"
              style={{ width: 38, height: 38, background: '#ecebff', color: '#5c4df0' }}
            >
              <UserPlus size={20} />
            </div>
            <div>
              <h5 className="fw-bold mb-0">Create Contributor</h5>
              <small className="text-muted">Only Reviewers can provision contributor accounts</small>
            </div>
          </div>

          <StateAlert type="danger" message={createError} onDismiss={() => setCreateError('')} />
          <StateAlert type="success" message={createSuccess} onDismiss={() => setCreateSuccess('')} />

          <div className="mt-3 mb-3">
            <label className="form-label fw-semibold small">Full Name</label>
            <input
              type="text"
              className="form-control op-input"
              placeholder="e.g., Arjun Kumar"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold small">Email Address</label>
            <input
              type="email"
              className="form-control op-input"
              placeholder="contributor@openpath.edu"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold small">Initial Password</label>
            <input
              type="password"
              className="form-control op-input"
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              required
            />
          </div>

          <button type="submit" className="btn btn-openpath w-100 py-2" disabled={creating}>
            {creating ? 'Creating Contributor...' : 'Create Contributor Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
