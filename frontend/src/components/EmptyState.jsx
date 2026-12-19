import { FolderOpen } from 'lucide-react';

export function EmptyState({
  icon: Icon = FolderOpen,
  title = 'Nothing here yet',
  description = 'No records were returned from the server.',
  action,
}) {
  return (
    <div
      className="text-center py-5 px-3 rounded-4"
      style={{ background: '#f8f9ff', border: '1px dashed #d4d8f2' }}
    >
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
        style={{ width: 58, height: 58, background: '#ecebff', color: '#5c4df0' }}
      >
        <Icon size={26} />
      </div>
      <h6 className="fw-bold mb-1" style={{ color: '#181a42' }}>
        {title}
      </h6>
      <p className="mb-3 mx-auto" style={{ color: '#64688c', maxWidth: 420, fontSize: '0.92rem' }}>
        {description}
      </p>
      {action}
    </div>
  );
}
