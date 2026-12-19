import { CheckCircle2, Clock, AlertTriangle, XCircle, Play, FileText } from 'lucide-react';

export function StatusBadge({ status }) {
  const normalized = (status || 'PENDING').toUpperCase();

  const map = {
    APPROVED: {
      label: 'Approved',
      bg: '#e7f8ef',
      color: '#198754',
      border: '#bcebd1',
      Icon: CheckCircle2,
    },
    PENDING: {
      label: 'Pending',
      bg: '#eef0ff',
      color: '#4e42d4',
      border: '#cfd3ff',
      Icon: Clock,
    },
    CHANGES_REQUESTED: {
      label: 'Changes Requested',
      bg: '#fff5e4',
      color: '#b96c00',
      border: '#fde0ab',
      Icon: AlertTriangle,
    },
    REJECTED: {
      label: 'Rejected',
      bg: '#ffecef',
      color: '#c92a37',
      border: '#ffc9cf',
      Icon: XCircle,
    },
  };

  const item = map[normalized] || map.PENDING;
  const { Icon } = item;

  return (
    <span
      className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill fw-semibold"
      style={{
        backgroundColor: item.bg,
        color: item.color,
        border: `1px solid ${item.border}`,
        fontSize: '0.77rem',
      }}
    >
      <Icon size={13} />
      {item.label}
    </span>
  );
}

export function ResourceTypeBadge({ type }) {
  const isPdf = (type || '').toUpperCase().includes('PDF');
  return (
    <span
      className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill fw-semibold"
      style={{
        backgroundColor: isPdf ? '#fff0f2' : '#ecebff',
        color: isPdf ? '#d63344' : '#5346e0',
        fontSize: '0.76rem',
      }}
    >
      {isPdf ? <FileText size={13} /> : <Play size={13} />}
      {isPdf ? 'PDF' : 'Video'}
    </span>
  );
}
