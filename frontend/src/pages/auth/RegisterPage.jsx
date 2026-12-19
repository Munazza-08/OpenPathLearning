import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { OpenPathLogo, RoleBadgeIcon } from '../../assets/OpenPathIllustrations';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import { ROLE_DASHBOARDS, ROLES } from '../../utils/constants';
import { getErrorMessage } from '../../utils/formatters';

export function RegisterPage() {
  const navigate = useNavigate();
  const { registerLearner } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('All fields are required to create a Learner account.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await registerLearner({
        name: form.name.trim(),
        fullName: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: ROLES.LEARNER,
      });

      if (result.autoAuthenticated) {
        navigate(ROLE_DASHBOARDS[ROLES.LEARNER], { replace: true });
      } else {
        navigate(`/login?role=${ROLES.LEARNER}&registered=true`, { replace: true });
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Registration failed. Please verify your details and try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="op-auth-split">
      {/* Left Brand Panel */}
      <div className="op-auth-left">
        <div className="position-relative" style={{ zIndex: 2, maxWidth: 360 }}>
          <div className="mb-3 d-flex justify-content-center">
            <OpenPathLogo size={54} />
          </div>
          <p className="fw-semibold mb-4" style={{ fontSize: '1.15rem', color: '#e6e8ff' }}>
            Learn • Share • Grow
          </p>
          <p className="fst-italic mb-0" style={{ color: '#cfd3f5', fontSize: '1.08rem', lineHeight: 1.6 }}>
            “Start your learning journey with curated resources tailored to your pace.”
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
        </svg>
      </div>

      {/* Right Registration Panel */}
      <div className="op-auth-right">
        <div className="op-auth-form-box">
          <div className="text-center mb-4">
            <div className="mb-2 d-flex justify-content-center">
              <RoleBadgeIcon role={ROLES.LEARNER} size={56} />
            </div>
            <h2 className="fw-bold mb-1" style={{ color: '#161848' }}>
              Register as Learner
            </h2>
            <p className="small text-muted mb-0">
              Registration is exclusively available for Learner accounts.
            </p>
          </div>

          <StateAlert type="danger" message={error} onDismiss={() => setError('')} />

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="regName" className="form-label fw-semibold">
                Full Name
              </label>
              <input
                id="regName"
                name="name"
                type="text"
                className="form-control op-input"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="regEmail" className="form-label fw-semibold">
                Email Address
              </label>
              <input
                id="regEmail"
                name="email"
                type="email"
                className="form-control op-input"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="regPassword" className="form-label fw-semibold">
                Password
              </label>
              <div className="position-relative">
                <input
                  id="regPassword"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control op-input pe-5"
                  placeholder="Create a password (min 6 chars)"
                  value={form.password}
                  onChange={handleChange}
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

            <div className="mb-4">
              <label htmlFor="regConfirm" className="form-label fw-semibold">
                Confirm Password
              </label>
              <input
                id="regConfirm"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                className="form-control op-input"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-openpath w-100 py-2 fs-6" disabled={submitting}>
              {submitting ? 'Creating Learner Account...' : 'Create Learner Account'}
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="mb-2" style={{ color: '#474b75' }}>
              Already have an account?{' '}
              <Link to={`/login?role=${ROLES.LEARNER}`} className="fw-bold" style={{ color: '#5652f2' }}>
                Login here
              </Link>
            </p>
            <Link to="/choose-role" className="small fw-semibold" style={{ color: '#64688c' }}>
              ← Back to Choose Role
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
