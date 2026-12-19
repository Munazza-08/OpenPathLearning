import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, BarChart3, Bookmark, Brain, Code2, Database, PlayCircle, Terminal } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import learnerService from '../../services/learnerService';
import resourceService from '../../services/resourceService';
import { getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import {
  SAMPLE_PREVIEW_LEARNER_DASHBOARD,
  SAMPLE_PREVIEW_RESOURCES,
} from '../../utils/samplePreviewData';

const POPULAR_TOPIC_CARDS = [
  { title: 'Web Development', icon: Code2, color: '#5c4df0', bg: '#ecebff' },
  { title: 'Python Programming', icon: Terminal, color: '#2b7de9', bg: '#e8f2ff' },
  { title: 'Data Science', icon: Database, color: '#24b47e', bg: '#e7f8ef' },
  { title: 'Machine Learning', icon: Brain, color: '#e67e22', bg: '#fff3e6' },
];

export function LearnerDashboardPage() {
  const { user, isPreviewMode } = useAuth();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [recentResources, setRecentResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    if (isPreviewMode) {
      setDashboard(SAMPLE_PREVIEW_LEARNER_DASHBOARD);
      setRecentResources(SAMPLE_PREVIEW_RESOURCES);
      setLoading(false);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const [dashData, resData] = await Promise.all([
        learnerService.getDashboard(),
        resourceService.getApprovedResources({ limit: 4 }).catch(() => []),
      ]);
      setDashboard(dashData?.data || dashData);
      const normalized = unwrapList(resData).map(normalizeResource).filter(Boolean);
      setRecentResources(normalized.slice(0, 4));
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load learner dashboard.'));
    } finally {
      setLoading(false);
    }
  }, [isPreviewMode]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) return <LoadingSpinner label="Loading your learner dashboard..." />;

  const lastWatched = normalizeResource(
    dashboard?.lastWatched || dashboard?.lastWatchedResource || dashboard?.continueLearning || recentResources[0]
  );

  const overallProgress = dashboard?.overallProgress ?? dashboard?.progressPercentage ?? 0;
  const totalCourses = dashboard?.totalCourses ?? dashboard?.coursesCount ?? recentResources.length;
  const totalVideos = dashboard?.totalVideos ?? dashboard?.videosCount ?? 0;

  return (
    <div className="d-flex flex-column gap-4">
      <StateAlert type="danger" message={error} onRetry={loadDashboard} />

      {/* Continue Learning Gradient Banner matching Reference Image 4 (Learner 1. Home) */}
      <div className="op-gradient-banner">
        <div className="row align-items-center g-3">
          <div className="col-md-8">
            <span
              className="badge rounded-pill mb-2 px-3 py-1"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff' }}
            >
              Welcome back, {user?.name || 'Learner'}
            </span>
            <h3 className="fw-bold mb-2">Continue Learning</h3>
            <p className="mb-3" style={{ color: '#ebeaff', fontSize: '0.98rem' }}>
              {lastWatched
                ? `You were last watching: ${lastWatched.title}`
                : 'Explore curated approved videos and PDFs tailored to your connection speed.'}
            </p>
            <button
              type="button"
              className="btn btn-light fw-bold rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
              style={{ color: '#4d41e3' }}
              onClick={() =>
                navigate(lastWatched?.id ? `/learner/resources/${lastWatched.id}` : '/learner/resources')
              }
            >
              <span>{lastWatched ? 'Continue' : 'Browse Courses'}</span>
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="col-md-4 d-none d-md-flex justify-content-end">
            <div
              className="rounded-4 p-3 d-flex align-items-center gap-3"
              style={{ background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(8px)' }}
            >
              <PlayCircle size={48} className="text-white" />
              <div>
                <div className="fw-bold">Curated Library</div>
                <small style={{ color: '#e6e4ff' }}>Approved Resources Only</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Courses Section */}
      <div className="op-panel-card">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h5 className="fw-bold mb-0">Popular Courses</h5>
          <Link
            to="/learner/resources"
            className="fw-semibold d-inline-flex align-items-center gap-1"
            style={{ color: '#5c4df0', fontSize: '0.9rem' }}
          >
            View All <ArrowRight size={15} />
          </Link>
        </div>

        <div className="row g-3">
          {POPULAR_TOPIC_CARDS.map((topic) => {
            const Icon = topic.icon;
            return (
              <div key={topic.title} className="col-6 col-md-3">
                <div
                  role="button"
                  tabIndex={0}
                  className="op-topic-tile"
                  onClick={() => navigate(`/learner/resources?topic=${encodeURIComponent(topic.title)}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate(`/learner/resources?topic=${encodeURIComponent(topic.title)}`);
                    }
                  }}
                >
                  <div
                    className="rounded-3 d-inline-flex align-items-center justify-content-center mb-2"
                    style={{ width: 52, height: 52, background: topic.bg, color: topic.color }}
                  >
                    <Icon size={26} />
                  </div>
                  <div className="fw-bold" style={{ color: '#181a42', fontSize: '0.92rem' }}>
                    {topic.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Learning Analytics Card */}
      <div className="op-panel-card">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <h5 className="fw-bold mb-0">Learning Analytics</h5>
          <div className="d-flex gap-2">
            <Link to="/learner/bookmarks" className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1">
              <Bookmark size={14} /> Bookmarks
            </Link>
            <Link to="/learner/history" className="btn btn-sm btn-openpath-outline">
              View History
            </Link>
          </div>
        </div>

        <div className="row g-3 align-items-center">
          <div className="col-6 col-md-3">
            <div className="op-stat-tile d-flex align-items-center justify-content-center">
              <BarChart3 size={46} style={{ color: '#5c4df0' }} />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="op-stat-tile">
              <div className="fw-bold fs-3" style={{ color: '#181a42' }}>
                {overallProgress}%
              </div>
              <div className="small text-muted fw-semibold">Overall Progress</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="op-stat-tile">
              <div className="fw-bold fs-3" style={{ color: '#5c4df0' }}>
                {totalCourses}
              </div>
              <div className="small text-muted fw-semibold">Courses</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="op-stat-tile">
              <div className="fw-bold fs-3" style={{ color: '#24b47e' }}>
                {totalVideos}
              </div>
              <div className="small text-muted fw-semibold">Videos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
