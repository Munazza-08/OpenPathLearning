import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { OpenPathLogo, RoleBadgeIcon } from '../../assets/OpenPathIllustrations';
import { ROLE_META, ROLES } from '../../utils/constants';

const ROLE_CARDS = [ROLES.LEARNER, ROLES.CONTRIBUTOR, ROLES.REVIEWER];

export function ChooseRolePage() {
  const navigate = useNavigate();

  const handleSelectRole = (role) => {
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="op-role-page">
      <div className="container" style={{ maxWidth: 940 }}>
        <div className="text-center mb-5">
          <div className="mb-3">
            <Link to="/" className="text-decoration-none">
              <OpenPathLogo size={42} darkText />
            </Link>
          </div>
          <h1 className="fw-bold mb-2" style={{ color: '#161848', fontSize: 'clamp(1.85rem, 3.5vw, 2.55rem)' }}>
            Choose Your Role
          </h1>
          <p className="mb-0" style={{ color: '#454970', fontSize: '1.08rem', fontWeight: 500 }}>
            Continue as:
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {ROLE_CARDS.map((roleKey) => {
            const meta = ROLE_META[roleKey];
            return (
              <div key={roleKey} className="col-12 col-md-4">
                <div
                  role="button"
                  tabIndex={0}
                  className="op-role-card"
                  onClick={() => handleSelectRole(roleKey)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectRole(roleKey);
                    }
                  }}
                >
                  <div className="mb-3">
                    <RoleBadgeIcon role={roleKey} size={74} />
                  </div>

                  <div>
                    <h4 className="fw-bold mb-2" style={{ color: '#161848' }}>
                      {meta.label}
                    </h4>
                    <p className="mb-4" style={{ color: '#5c6084', fontSize: '0.96rem', lineHeight: 1.5 }}>
                      {meta.description}
                    </p>
                  </div>

                  <span className="op-role-arrow-btn" aria-hidden="true">
                    <ArrowRight size={20} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-5">
          <Link
            to="/"
            className="d-inline-flex align-items-center gap-2 fw-semibold"
            style={{ color: '#5652f2', fontSize: '0.94rem' }}
          >
            <ArrowLeft size={16} />
            Back to OpenPath Home
          </Link>
        </div>
      </div>
    </div>
  );
}
