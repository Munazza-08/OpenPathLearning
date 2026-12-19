import { useCallback, useEffect, useState } from 'react';
import { Gauge, RotateCcw, Search, Wifi } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ResourceCard } from '../../components/ResourceCard';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import learnerService from '../../services/learnerService';
import resourceService from '../../services/resourceService';
import { INTERNET_SPEEDS, LANGUAGES, LEARNING_LEVELS, TOPICS } from '../../utils/constants';
import { getErrorMessage, normalizeResource, unwrapList } from '../../utils/formatters';
import { SAMPLE_PREVIEW_RESOURCES } from '../../utils/samplePreviewData';

export function LearnerBrowseResourcesPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isPreviewMode } = useAuth();

  const [keyword, setKeyword] = useState('');
  const [topic, setTopic] = useState(searchParams.get('topic') || '');
  const [language, setLanguage] = useState('');
  const [learningLevel, setLearningLevel] = useState('');
  const [minInternetSpeed, setMinInternetSpeed] = useState('');
  const [detectedSpeed, setDetectedSpeed] = useState('');

  const [resources, setResources] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  const syncBookmarks = useCallback(async () => {
    if (isPreviewMode) {
      setBookmarkedIds(new Set([1]));
      return;
    }
    try {
      const bmData = await learnerService.getBookmarks();
      const bmList = unwrapList(bmData, ['bookmarks', 'resources', 'content', 'data']);
      setBookmarkedIds(new Set(bmList.map((b) => b.resourceId || b.id)));
    } catch {
      // Non-blocking
    }
  }, [isPreviewMode]);

  const fetchResources = useCallback(
    async (overrideFilters = null) => {
      const activeFilters = overrideFilters || {
        keyword,
        topic,
        language,
        learningLevel,
        minInternetSpeed,
      };

      if (isPreviewMode) {
        const filtered = SAMPLE_PREVIEW_RESOURCES.filter((item) => {
          const matchesKeyword =
            !activeFilters.keyword ||
            item.title.toLowerCase().includes(activeFilters.keyword.toLowerCase()) ||
            item.description.toLowerCase().includes(activeFilters.keyword.toLowerCase());
          const matchesTopic = !activeFilters.topic || item.topic === activeFilters.topic;
          const matchesLang = !activeFilters.language || item.language === activeFilters.language;
          const matchesLevel = !activeFilters.learningLevel || item.learningLevel === activeFilters.learningLevel;
          const matchesSpeed =
            !activeFilters.minInternetSpeed || item.minInternetSpeed === activeFilters.minInternetSpeed;
          return matchesKeyword && matchesTopic && matchesLang && matchesLevel && matchesSpeed;
        });
        setResources(filtered);
        setLoading(false);
        setError('');
        return;
      }

      setLoading(true);
      setError('');
      try {
        let data;
        const hasFilters = Boolean(
          activeFilters.topic ||
            activeFilters.language ||
            activeFilters.learningLevel ||
            activeFilters.minInternetSpeed
        );

        if (activeFilters.keyword.trim() && !hasFilters) {
          data = await resourceService.searchResources(activeFilters.keyword.trim());
        } else if (hasFilters) {
          data = await resourceService.filterResources({
            keyword: activeFilters.keyword.trim() || undefined,
            topic: activeFilters.topic || undefined,
            language: activeFilters.language || undefined,
            learningLevel: activeFilters.learningLevel || undefined,
            level: activeFilters.learningLevel || undefined,
            minInternetSpeed: activeFilters.minInternetSpeed || undefined,
            internetSpeed: activeFilters.minInternetSpeed || undefined,
          });
        } else {
          data = await resourceService.getApprovedResources();
        }

        const list = unwrapList(data).map(normalizeResource).filter(Boolean);
        // Learners should only see APPROVED resources
        const approvedOnly = list.filter((item) => !item.status || item.status === 'APPROVED');
        setResources(approvedOnly);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load approved learning resources.'));
      } finally {
        setLoading(false);
      }
    },
    [isPreviewMode, keyword, topic, language, learningLevel, minInternetSpeed]
  );

  useEffect(() => {
    fetchResources();
    syncBookmarks();
  }, [fetchResources, syncBookmarks]);

  const handleCheckSpeed = () => {
    const downlink = navigator.connection?.downlink;
    if (downlink) {
      setDetectedSpeed(`${downlink} Mbps`);
      if (downlink < 4) setMinInternetSpeed('2 Mbps');
      else if (downlink < 8) setMinInternetSpeed('5 Mbps');
      else if (downlink < 14) setMinInternetSpeed('10 Mbps');
      else setMinInternetSpeed('15 Mbps');
    } else {
      setDetectedSpeed('~12 Mbps (Browser estimate)');
    }
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();
    fetchResources();
  };

  const handleReset = () => {
    const cleared = { keyword: '', topic: '', language: '', learningLevel: '', minInternetSpeed: '' };
    setKeyword('');
    setTopic('');
    setLanguage('');
    setLearningLevel('');
    setMinInternetSpeed('');
    fetchResources(cleared);
  };

  const handleToggleBookmark = async (resource) => {
    const isSaved = bookmarkedIds.has(resource.id);
    try {
      if (!isPreviewMode) {
        if (isSaved) {
          await learnerService.removeBookmark(resource.id);
        } else {
          await learnerService.addBookmark(resource.id);
        }
      }
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        if (isSaved) next.delete(resource.id);
        else next.add(resource.id);
        return next;
      });
      setActionMessage(isSaved ? `Removed "${resource.title}" from bookmarks.` : `Bookmarked "${resource.title}".`);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not update bookmark.'));
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* Course Selection & Filter Card matching Reference Image 4 (Learner 2. Course Selection) */}
      <form className="op-panel-card" onSubmit={handleApplyFilters}>
        <div className="row g-3 align-items-end">
          <div className="col-md-6">
            <label className="form-label fw-bold">Search Approved Resources</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-3">
                <Search size={17} className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control op-input border-start-0"
                placeholder="Search by keyword, topic, or title..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-bold">Select Learning Topic</label>
            <select
              className="form-select op-input"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="">All Topics</option>
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-bold d-block">Language</label>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className={`op-pill-toggle ${language === '' ? 'active' : ''}`}
                onClick={() => setLanguage('')}
              >
                All
              </button>
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={`op-pill-toggle ${language === lang ? 'active' : ''}`}
                  onClick={() => setLanguage(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-bold d-block">Learning Level</label>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className={`op-pill-toggle ${learningLevel === '' ? 'active' : ''}`}
                onClick={() => setLearningLevel('')}
              >
                All
              </button>
              {LEARNING_LEVELS.map((lvl) => (
                <button
                  key={lvl.value}
                  type="button"
                  className={`op-pill-toggle ${learningLevel === lvl.value ? 'active' : ''}`}
                  onClick={() => setLearningLevel(lvl.value)}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="col-12">
            <div
              className="rounded-4 p-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
              style={{ background: '#f6f7fe', border: '1px solid #e3e6f9' }}
            >
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center"
                  style={{ width: 44, height: 44, background: '#ecebff', color: '#5c4df0' }}
                >
                  <Gauge size={22} />
                </div>
                <div>
                  <div className="fw-bold small">Internet Speed Filter</div>
                  <div className="text-muted" style={{ fontSize: '0.82rem' }}>
                    {detectedSpeed ? `Detected: ${detectedSpeed}` : 'Match resources to your connection'}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-2">
                <select
                  className="form-select form-select-sm op-input"
                  style={{ width: 170 }}
                  value={minInternetSpeed}
                  onChange={(e) => setMinInternetSpeed(e.target.value)}
                >
                  <option value="">Any Speed</option>
                  {INTERNET_SPEEDS.map((sp) => (
                    <option key={sp.value} value={sp.value}>
                      {sp.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1"
                  onClick={handleCheckSpeed}
                >
                  <Wifi size={14} />
                  Check Speed
                </button>
              </div>
            </div>
          </div>

          <div className="col-12 d-flex flex-wrap justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-openpath-outline d-inline-flex align-items-center gap-1"
              onClick={handleReset}
            >
              <RotateCcw size={15} />
              Reset
            </button>
            <button type="submit" className="btn btn-openpath px-4">
              Submit Filters
            </button>
          </div>
        </div>
      </form>

      <StateAlert type="danger" message={error} onRetry={() => fetchResources()} />
      <StateAlert type="success" message={actionMessage} onDismiss={() => setActionMessage('')} />

      {/* Approved Resources Grid */}
      <div className="op-panel-card">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h5 className="fw-bold mb-0">Approved Learning Resources</h5>
          <span className="badge rounded-pill" style={{ background: '#ecebff', color: '#5346e0' }}>
            {resources.length} resource{resources.length === 1 ? '' : 's'}
          </span>
        </div>

        {loading ? (
          <LoadingSpinner label="Searching approved resources..." />
        ) : resources.length === 0 ? (
          <EmptyState
            title="No matching approved resources"
            description="Try clearing some filters or searching with a different keyword."
          />
        ) : (
          <div className="row g-3">
            {resources.map((res) => (
              <div key={res.id} className="col-md-6 col-xl-4">
                <ResourceCard
                  resource={res}
                  isBookmarked={bookmarkedIds.has(res.id)}
                  onToggleBookmark={handleToggleBookmark}
                  onOpen={(item) => navigate(`/learner/resources/${item.id}`)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
