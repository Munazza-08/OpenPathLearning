import { ArrowRight, BookOpenCheck, CheckCircle2, Mail, ShieldCheck, Sparkles, UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroLaptopIllustration, OpenPathLogo } from '../../assets/OpenPathIllustrations';
import { useAuth } from '../../hooks/useAuth';
import { ROLE_DASHBOARDS } from '../../utils/constants';

export function LandingPage() {
  const { isAuthenticated, role } = useAuth();
  const dashboardRoute = ROLE_DASHBOARDS[role] || '/choose-role';

  return (
    <div>
      {/* Hero Section matching Reference Image 1 */}
      <section className="op-landing-hero">
        <header className="op-landing-nav">
          <div className="container d-flex align-items-center justify-content-between gap-3">
            <Link to="/" className="text-decoration-none">
              <OpenPathLogo size={36} />
            </Link>

            <nav className="d-none d-md-flex align-items-center gap-4">
              <a href="#about" className="op-landing-nav-link">
                About
              </a>
              <a href="#features" className="op-landing-nav-link">
                Features
              </a>
              <a href="#contact" className="op-landing-nav-link">
                Contact
              </a>
            </nav>

            <div className="d-flex align-items-center gap-2">
              {isAuthenticated ? (
                <Link to={dashboardRoute} className="op-landing-login-btn text-decoration-none">
                  Dashboard
                </Link>
              ) : (
                <Link to="/choose-role" className="op-landing-login-btn text-decoration-none">
                  Login
                </Link>
              )}
            </div>
          </div>
        </header>

        <div className="container flex-grow-1 d-flex align-items-center position-relative py-4 py-lg-5" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-4 w-100">
            <div className="col-lg-6 text-start">
              <h1 className="op-hero-title mb-3">
                Open<span className="op-hero-accent">Path</span>
              </h1>
              <p className="op-hero-tagline mb-3">Learn • Share • Grow</p>
              <p className="op-hero-desc mb-4">
                A platform to explore curated learning resources, contribute knowledge, and help others learn.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <Link
                  to={isAuthenticated ? dashboardRoute : '/choose-role'}
                  className="btn btn-openpath btn-openpath-pill d-inline-flex align-items-center gap-2 fs-6"
                >
                  <span>Get Started</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <HeroLaptopIllustration />
            </div>
          </div>
        </div>

        {/* Bottom glowing wave curves matching Reference Image 1 */}
        <svg
          className="op-landing-wave"
          viewBox="0 0 1440 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120C210 60 410 155 680 120C950 85 1170 25 1440 75V190H0V120Z"
            fill="rgba(96, 80, 246, 0.28)"
          />
          <path
            d="M0 148C270 105 510 175 810 135C1080 98 1270 60 1440 110V190H0V148Z"
            fill="rgba(125, 108, 255, 0.22)"
          />
        </svg>
      </section>

      {/* About Section */}
      <section id="about" className="op-landing-section bg-white">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <span
                className="badge rounded-pill px-3 py-2 mb-3"
                style={{ background: '#ecebff', color: '#5346e0', fontWeight: 700 }}
              >
                About OpenPath
              </span>
              <h2 className="fw-bold mb-3" style={{ color: '#161848' }}>
                Quality-Verified Knowledge Built for Every Connection Speed
              </h2>
              <p className="text-muted mb-3" style={{ lineHeight: 1.7 }}>
                OpenPath connects Learners, Contributors, and Reviewers in a structured learning ecosystem.
                Every video tutorial and PDF study guide is reviewed for accuracy and tagged with topic,
                language, learning level, and minimum internet speed before reaching learners.
              </p>
              <div className="d-flex flex-column gap-2">
                {[
                  'Curated PDFs and video lessons tailored to bandwidth needs',
                  'Dedicated Contributor uploads with status tracking and feedback loops',
                  'Strict Reviewer moderation ensuring only approved resources go live',
                ].map((point) => (
                  <div key={point} className="d-flex align-items-center gap-2 fw-medium" style={{ color: '#2b2e5b' }}>
                    <CheckCircle2 size={18} style={{ color: '#5c4df0' }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="op-landing-feature-card">
                    <Sparkles size={26} className="mb-3" style={{ color: '#5c4df0' }} />
                    <h6 className="fw-bold">Learner Discovery</h6>
                    <p className="small text-muted mb-0">
                      Filter by topic, language, difficulty level, and minimum connection speed.
                    </p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="op-landing-feature-card">
                    <UploadCloud size={26} className="mb-3" style={{ color: '#5c4df0' }} />
                    <h6 className="fw-bold">Creator Studio</h6>
                    <p className="small text-muted mb-0">
                      Upload videos, PDF guides, or curated links and monitor approval status.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="op-landing-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-2" style={{ color: '#161848' }}>
              Three Tailored Workspaces
            </h2>
            <p className="text-muted mx-auto" style={{ maxWidth: 560 }}>
              Dedicated role-based workflows designed to keep learning accessible, contributions organized, and quality consistent.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="op-landing-feature-card">
                <div
                  className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: 48, height: 48, background: '#ecebff', color: '#5c4df0' }}
                >
                  <BookOpenCheck size={24} />
                </div>
                <h5 className="fw-bold">Learner Workspace</h5>
                <p className="text-muted small mb-0">
                  Explore approved resources, bookmark courses, track learning history, and test connection speed readiness.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="op-landing-feature-card">
                <div
                  className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: 48, height: 48, background: '#ecebff', color: '#5c4df0' }}
                >
                  <UploadCloud size={24} />
                </div>
                <h5 className="fw-bold">Contributor Workspace</h5>
                <p className="text-muted small mb-0">
                  Submit multipart PDFs, video files, or video links, manage edits, and respond to reviewer notes.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="op-landing-feature-card">
                <div
                  className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: 48, height: 48, background: '#ecebff', color: '#5c4df0' }}
                >
                  <ShieldCheck size={24} />
                </div>
                <h5 className="fw-bold">Reviewer Workspace</h5>
                <p className="text-muted small mb-0">
                  Preview pending resources, approve or request corrections, audit review history, and onboard contributors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Footer Section */}
      <footer id="contact" className="py-5 text-white" style={{ background: '#141545' }}>
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <OpenPathLogo size={30} />
            <p className="small mb-0 mt-2" style={{ color: '#c4c8ee' }}>
              Learn • Share • Grow — OpenPath Learning Platform
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className="small d-inline-flex align-items-center gap-2" style={{ color: '#d5d8f8' }}>
              <Mail size={16} />
              support@openpath.edu
            </span>
            <Link to="/choose-role" className="btn btn-openpath btn-sm btn-openpath-pill">
              Continue to Platform
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
