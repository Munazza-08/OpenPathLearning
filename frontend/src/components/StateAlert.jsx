import { AlertCircle, CheckCircle2, Info, RefreshCw } from 'lucide-react';

export function StateAlert({
  type = 'danger',
  message,
  onRetry,
  onDismiss,
  actionLabel,
  onAction,
}) {
  if (!message) return null;

  const config = {
    danger: {
      bg: '#fff2f3',
      border: '#f7c5ca',
      color: '#a32331',
      Icon: AlertCircle,
    },
    success: {
      bg: '#edfbf4',
      border: '#b8ebd2',
      color: '#166e48',
      Icon: CheckCircle2,
    },
    info: {
      bg: '#f0efff',
      border: '#d1ceff',
      color: '#3f34b8',
      Icon: Info,
    },
  }[type] || {
    bg: '#fff2f3',
    border: '#f7c5ca',
    color: '#a32331',
    Icon: AlertCircle,
  };

  const { Icon } = config;

  return (
    <div
      className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2 rounded-3 mb-3"
      style={{
        backgroundColor: config.bg,
        border: `1px solid ${config.border}`,
        color: config.color,
        fontSize: '0.92rem',
      }}
      role="alert"
    >
      <div className="d-flex align-items-center gap-2">
        <Icon size={18} className="flex-shrink-0" />
        <span className="fw-medium">{message}</span>
      </div>
      <div className="d-flex align-items-center gap-2">
        {onRetry && (
          <button
            type="button"
            className="btn btn-sm btn-light border d-inline-flex align-items-center gap-1 fw-semibold"
            onClick={onRetry}
          >
            <RefreshCw size={14} />
            Retry
          </button>
        )}
        {onAction && actionLabel && (
          <button
            type="button"
            className="btn btn-sm btn-openpath"
            onClick={onAction}
          >
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            className="btn-close"
            style={{ fontSize: '0.7rem' }}
            aria-label="Close"
            onClick={onDismiss}
          />
        )}
      </div>
    </div>
  );
}
