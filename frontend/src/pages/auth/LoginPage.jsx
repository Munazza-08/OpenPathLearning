import { useState } from 'react';
import { Eye, EyeOff, Info } from 'lucide-react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { OpenPathLogo, RoleBadgeIcon } from '../../assets/OpenPathIllustrations';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import { ROLE_DASHBOARDS, ROLE_META, ROLES } from '../../utils/constants';
import { getErrorMessage } from '../../utils/formatters';

export function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { login, enterPreviewMode, sessionNotice, clearSessionNotice } = useAuth();

  const initialRoleParam = (searchParams.get('role') || ROLES.LEARNER).toUpperCase();
  const selectedRole = Object.values(ROLES).includes(initialRoleParam) ? initialRoleParam : ROLES.LEARNER;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotNote, setShowForgotNote] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const registeredSuccess = searchParams.get('registered') === 'true';
  const expiredQuery = searchParams.get('expired') === 'true';

  const handleRoleSwitch = (nextRole) => {
    setError('');
    setSearchParams({ role: nextRole });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    clearSessionNotice();

    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      const { redirectPath } = await login({
        email: email.trim(),
        password,
        rememberMe,
        expectedRole: selectedRole,
      });

      const fromPath = location.state?.from?.pathname;
      navigate(fromPath || redirectPath, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Invalid credentials or unable to sign in.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handlePreviewUi = () => {
    enterPreviewMode(selectedRole);
    navigate(ROLE_DASHBOARDS[selectedRole], { replace: true });
  };

  const roleMeta = ROLE_META[selectedRole];

  return (
    <div className="op-auth-split">
      {/* Left Brand Panel matching Reference Image 3 */}
      <div className="op-auth-left">
        <div className="position-relative" style={{ zIndex: 2, maxWidth: 360 }}>
          <div className="mb-3 d-flex justify-content-center">
            <OpenPathLogo size={54} />
          </div>
          <p className="fw-semibold mb-4" style={{ fontSize: '1.15rem', color: '#e6e8ff' }}>
            Learn • Share • Grow
          </p>
          <p className="fst-italic mb-0" style={{ color: '#cfd3f5', fontSize: '1.08rem', lineHeight: 1.6 }}>
            “Knowledge shared is knowledge multiplied.”
          </p>
        </div>

        <svg
          className="op-landing-wave"
          viewBox="0 0 800 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 110C180 50 340 145 520 110C650 85 730 40 800 75V180H0V110Z"
            fill="rgba(104, 88, 250, 0.28)"
          />
          <path
            d="M0 140C210 100 420 165 620 125C710 108 765 85 800 105V180H0V140Z"
            fill="rgba(128, 112, 255, 0.22)"
          />
        </svg>
      </div>

      {/* Right Login Form Panel */}
      <div className="op-auth-right">
        <div className="op-auth-form-box">
          <div className="text-center mb-4">
            <div className="mb-2 d-flex justify-content-center">
              <RoleBadgeIcon role={selectedRole} size={58} />
            </div>
            <h2 className="fw-bold mb-2" style={{ color: '#161848' }}>
              Login as {roleMeta.label}
            </h2>

            {/* Quick Role Switch Pills */}
            <div className="d-inline-flex gap-1 p-1 rounded-pill bg-light border mt-1">
              {Object.values(ROLES).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleSwitch(r)}
                  className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                    selectedRole === r ? 'btn-openpath' : 'btn-light text-muted border-0'
                  }`}
                  style={{ fontSize: '0.78rem' }}
                >
                  {ROLE_META[r].label}
                </button>
              ))}
            </div>
          </div>

          {registeredSuccess && (
            <StateAlert
              type="success"
              message="Learner account registered! Sign in with your new credentials."
            />
          )}

          {(sessionNotice || expiredQuery) && (
            <StateAlert
              type="info"
              message={sessionNotice || 'Your session expired. Please login again.'}
              onDismiss={clearSessionNotice}
            />
          )}

          <StateAlert type="danger" message={error} onDismiss={() => setError('')} />

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="loginEmail" className="form-label fw-semibold" style={{ color: '#242758' }}>
                Email Address
              </label>
              <input
                id="loginEmail"
                type="email"
                className="form-control op-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="loginPassword" className="form-label fw-semibold" style={{ color: '#242758' }}>
                Password
              </label>
              <div className="position-relative">
                <input
                  id="loginPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control op-input pe-5"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="btn btn-link position-absolute top-50 end-0 translate-middle-y text-muted pe-3"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between mb-4">
              <div className="form-check">
                <input
                  id="rememberMe"
                  type="checkbox"
                  className="form-check-input"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label htmlFor="rememberMe" className="form-check-label fw-medium" style={{ color: '#393d6b' }}>
                  Remember me
                </label>
              </div>

              <button
                type="button"
                className="btn btn-link p-0 fw-semibold text-decoration-none"
                style={{ color: '#5652f2', fontSize: '0.9rem' }}
                onClick={() => setShowForgotNote((v) => !v)}
              >
                Forgot password?
              </button>
            </div>

            {showForgotNote && (
              <div
                className="rounded-3 p-2 px-3 mb-3 d-flex align-items-start gap-2 small"
                style={{ background: '#f1f0ff', color: '#3e35b3', border: '1px solid #d5d2ff' }}
              >
                <Info size={16} className="mt-1 flex-shrink-0" />
                <span>
                  Password recovery is managed by your OpenPath administrator or backend security workflow.
                </span>
              </div>
            )}

            <button type="submit" className="btn btn-openpath w-100 py-2 fs-6" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <div className="text-center mt-4">
            {selectedRole === ROLES.LEARNER ? (
              <p className="mb-2" style={{ color: '#474b75' }}>
                New user?{' '}
                <Link to="/register" className="fw-bold" style={{ color: '#5652f2' }}>
                  Register here
                </Link>
              </p>
            ) : (
              <p className="small text-muted mb-2">
                {selectedRole === ROLES.CONTRIBUTOR
                  ? 'Contributor accounts are created by Reviewers. New learners can '
                  : 'Reviewer accounts are provisioned by backend administrators. Learners can '}
                <Link to="/register" className="fw-semibold" style={{ color: '#5652f2' }}>
                  register here
                </Link>
                .
              </p>
            )}

            <div className="mt-4 p-3 rounded-4 text-start" style={{ background: '#f4f5fe', border: '1px dashed #c7c3ff' }}>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="fw-bold small" style={{ color: '#2b2875' }}>
                  Sample UI Preview (Backend Offline)
                </span>
                <span className="badge rounded-pill" style={{ background: '#fff3cd', color: '#7a5200', fontSize: '0.7rem' }}>
                  Demo Only
                </span>
              </div>
              <p className="text-muted mb-2" style={{ fontSize: '0.79rem' }}>
                Explore all screens immediately without Spring Boot running:
              </p>
              <div className="d-flex flex-wrap gap-2">
                {Object.values(ROLES).map((previewKey) => (
                  <button
                    key={previewKey}
                    type="button"
                    className="btn btn-sm btn-openpath-outline flex-grow-1"
                    style={{ fontSize: '0.78rem', padding: '0.35rem 0.65rem' }}
                    onClick={() => {
                      enterPreviewMode(previewKey);
                      navigate(ROLE_DASHBOARDS[previewKey], { replace: true });
                    }}
                  >
                    Preview {ROLE_META[previewKey].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 mt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
              <Link to="/choose-role" className="small fw-semibold" style={{ color: '#64688c' }}>
                ← Choose another role
              </Link>
              <button
                type="button"
                className="btn btn-sm btn-link p-0 fw-semibold text-decoration-none"
                style={{ fontSize: '0.82rem', color: '#5652f2' }}
                onClick={handlePreviewUi}
              >
                Open {roleMeta.label} Preview →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
