export function LoadingSpinner({ label = 'Loading...', fullScreen = false }) {
  const content = (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 gap-3">
      <div
        className="spinner-border"
        role="status"
        style={{ width: '2.4rem', height: '2.4rem', color: '#5c4df0' }}
      >
        <span className="visually-hidden">{label}</span>
      </div>
      <span className="fw-semibold" style={{ color: '#64688c', fontSize: '0.94rem' }}>
        {label}
      </span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ background: '#eef1fc' }}>
        {content}
      </div>
    );
  }

  return content;
}
