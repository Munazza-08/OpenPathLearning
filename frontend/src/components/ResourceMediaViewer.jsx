import { ExternalLink, FileText, PlayCircle } from 'lucide-react';
import { getYouTubeEmbedUrl, resolveResourceMediaUrl } from '../utils/formatters';

export function ResourceMediaViewer({ resource }) {
  if (!resource) return null;

  const isPdf = (resource.type || '').toUpperCase() === 'PDF';
  const resolvedFile = resolveResourceMediaUrl(resource.fileUrl);
  const resolvedVideo = resolveResourceMediaUrl(resource.videoUrl || resource.fileUrl);
  const youtubeEmbed = getYouTubeEmbedUrl(resource.videoUrl);

  if (isPdf) {
    return (
      <div className="rounded-4 overflow-hidden border" style={{ borderColor: '#e2e5f8', background: '#f8f9ff' }}>
        {resolvedFile ? (
          <>
            <iframe
              title={resource.title}
              src={resolvedFile}
              style={{ width: '100%', height: '460px', border: 'none' }}
            />
            <div className="d-flex align-items-center justify-content-between px-3 py-2 bg-white border-top">
              <span className="small text-muted d-inline-flex align-items-center gap-1">
                <FileText size={15} />
                PDF Resource Preview
              </span>
              <a
                href={resolvedFile}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1"
              >
                Open / Download PDF <ExternalLink size={14} />
              </a>
            </div>
          </>
        ) : (
          <div className="p-5 text-center text-muted">
            <FileText size={40} className="mb-2 text-danger" />
            <p className="mb-0 fw-semibold">PDF file URL not provided by backend response yet.</p>
          </div>
        )}
      </div>
    );
  }

  if (youtubeEmbed) {
    return (
      <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm bg-dark">
        <iframe
          src={youtubeEmbed}
          title={resource.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (resolvedVideo) {
    return (
      <div className="rounded-4 overflow-hidden bg-dark shadow-sm">
        <video controls className="w-100" style={{ maxHeight: 440 }} src={resolvedVideo}>
          Your browser does not support embedded video playback.
        </video>
        <div className="d-flex justify-content-end px-3 py-2 bg-white border-top">
          <a
            href={resolvedVideo}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-openpath-outline d-inline-flex align-items-center gap-1"
          >
            Open Video Source <ExternalLink size={14} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-4 p-5 text-center bg-light border">
      <PlayCircle size={42} className="mb-2" style={{ color: '#5c4df0' }} />
      <p className="mb-0 fw-semibold text-muted">No playable video stream or URL attached.</p>
    </div>
  );
}
