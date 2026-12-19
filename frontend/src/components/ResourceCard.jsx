import { Bookmark, FileText, Gauge, Globe, Play } from 'lucide-react';
import { ResourceTypeBadge, StatusBadge } from './StatusBadge';

export function ResourceCard({
  resource,
  onOpen,
  isBookmarked = false,
  onToggleBookmark,
  showStatus = false,
  footerActions,
}) {
  const isPdf = (resource.type || '').toUpperCase() === 'PDF';

  return (
    <div
      className="op-panel-card h-100 d-flex flex-column justify-content-between p-3"
      style={{ transition: 'transform 0.18s ease, box-shadow 0.18s ease' }}
    >
      <div>
        {/* Visual Header Thumbnail */}
        <div
          className="rounded-3 mb-3 p-3 d-flex align-items-center justify-content-between position-relative"
          style={{
            background: isPdf
              ? 'linear-gradient(135deg, #fff1f2 0%, #ffe4e7 100%)'
              : 'linear-gradient(135deg, #1d1e63 0%, #5c4df0 100%)',
            minHeight: 110,
            cursor: onOpen ? 'pointer' : 'default',
          }}
          onClick={() => onOpen?.(resource)}
        >
          <div className="d-flex align-items-center gap-2">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{
                width: 44,
                height: 44,
                background: isPdf ? '#ffffff' : 'rgba(255,255,255,0.18)',
                color: isPdf ? '#dc3545' : '#ffffff',
              }}
            >
              {isPdf ? <FileText size={22} /> : <Play size={22} />}
            </div>
            <span
              className="fw-semibold"
              style={{ color: isPdf ? '#8f1d2c' : '#e6e8ff', fontSize: '0.84rem' }}
            >
              {resource.topic}
            </span>
          </div>

          {onToggleBookmark && (
            <button
              type="button"
              className="btn btn-sm rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{
                width: 34,
                height: 34,
                background: isBookmarked ? '#ffd43b' : 'rgba(255,255,255,0.9)',
                color: isBookmarked ? '#4d3500' : '#4a4e73',
                border: 'none',
              }}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark resource'}
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(resource);
              }}
            >
              <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
          <ResourceTypeBadge type={resource.type} />
          {showStatus && <StatusBadge status={resource.status} />}
          <span
            className="badge rounded-pill"
            style={{ background: '#f2f3fd', color: '#474c78', fontWeight: 600 }}
          >
            {resource.learningLevel}
          </span>
        </div>

        <h6
          className="fw-bold mb-1"
          style={{ color: '#181a42', cursor: onOpen ? 'pointer' : 'default' }}
          onClick={() => onOpen?.(resource)}
        >
          {resource.title}
        </h6>

        {resource.description && (
          <p
            className="mb-3"
            style={{
              color: '#64688c',
              fontSize: '0.86rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {resource.description}
          </p>
        )}
      </div>

      <div>
        <div
          className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 mb-2 border-top"
          style={{ fontSize: '0.8rem', color: '#64688c' }}
        >
          <span className="d-inline-flex align-items-center gap-1">
            <Globe size={13} />
            {resource.language}
          </span>
          <span className="d-inline-flex align-items-center gap-1">
            <Gauge size={13} />
            {resource.minInternetSpeed}
          </span>
        </div>

        {footerActions ? (
          footerActions
        ) : (
          onOpen && (
            <button
              type="button"
              className="btn btn-openpath w-100 btn-sm"
              onClick={() => onOpen(resource)}
            >
              Open Resource
            </button>
          )
        )}
      </div>
    </div>
  );
}
