import { useCallback, useEffect, useState } from 'react';
import { Mail, Shield, UserCheck } from 'lucide-react';
import profileService from '../services/profileService';
import { useAuth } from '../hooks/useAuth';
import { formatDate, getErrorMessage } from '../utils/formatters';
import { LoadingSpinner } from './LoadingSpinner';
import { StateAlert } from './StateAlert';

export function ProfileView({ children }) {
  const { user, isPreviewMode } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProfile = useCallback(async () => {
    if (isPreviewMode) {
      setProfile(user);
      setLoading(false);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await profileService.getProfile();
      setProfile(data?.user || data?.data || data);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load profile details.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode, user]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const displayed = profile || user;

  if (loading) return <LoadingSpinner label="Fetching your profile..." />;

  return (
    <div className="row g-4">
      <div className="col-lg-5">
        <div className="op-panel-card text-center">
          <StateAlert type="danger" message={error} onRetry={loadProfile} />

          <div
            className="rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3 text-white fw-bold"
            style={{
              width: 88,
              height: 88,
              fontSize: '2rem',
              background: 'linear-gradient(135deg, #6459f5 0%, #837aff 100%)',
              boxShadow: '0 12px 24px rgba(100, 89, 245, 0.28)',
            }}
          >
            {(displayed?.name || 'U').charAt(0).toUpperCase()}
          </div>

          <h4 className="fw-bold mb-1">{displayed?.name || 'OpenPath User'}</h4>
          <span
            className="badge rounded-pill px-3 py-2 mb-3"
            style={{ background: '#ecebff', color: '#5346e0', fontWeight: 700 }}
          >
            {displayed?.role || 'USER'}
          </span>

          <div className="text-start mt-3 d-flex flex-column gap-2">
            <div className="op-resource-row py-2">
              <span className="text-muted small d-inline-flex align-items-center gap-2">
                <Mail size={15} /> Email
              </span>
              <span className="fw-semibold small">{displayed?.email || '—'}</span>
            </div>
            <div className="op-resource-row py-2">
              <span className="text-muted small d-inline-flex align-items-center gap-2">
                <Shield size={15} /> Account Role
              </span>
              <span className="fw-semibold small">{displayed?.role || '—'}</span>
            </div>
            <div className="op-resource-row py-2">
              <span className="text-muted small d-inline-flex align-items-center gap-2">
                <UserCheck size={15} /> Member Since
              </span>
              <span className="fw-semibold small">{formatDate(displayed?.createdAt || displayed?.joinedAt)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-7">{children}</div>
    </div>
  );
}
