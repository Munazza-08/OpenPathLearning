import { useRef, useState } from 'react';
import { ArrowLeft, FileText, Link2, UploadCloud, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { StateAlert } from '../../components/StateAlert';
import { useAuth } from '../../hooks/useAuth';
import contributorService from '../../services/contributorService';
import { INTERNET_SPEEDS, LANGUAGES, LEARNING_LEVELS, TOPICS } from '../../utils/constants';
import { getErrorMessage } from '../../utils/formatters';

export function ContributorUploadPage({ mode = 'VIDEO' }) {
  const isPdfMode = mode === 'PDF';
  const navigate = useNavigate();
  const { isPreviewMode } = useAuth();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    topic: TOPICS[0],
    language: LANGUAGES[0],
    learningLevel: 'MEDIUM',
    minInternetSpeed: '5 Mbps',
    videoUrl: '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    if (isPdfMode && file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a valid PDF document (.pdf).');
      return;
    }
    if (!isPdfMode && !file.type.startsWith('video/')) {
      setError('Please select a valid video file (MP4, WebM, MOV, etc.).');
      return;
    }
    setError('');
    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.title.trim()) {
      setError('Please provide a resource title.');
      return;
    }

    if (isPdfMode && !selectedFile) {
      setError('Please attach a PDF file to upload.');
      return;
    }

    if (!isPdfMode && !selectedFile && !form.videoUrl.trim()) {
      setError('Please either paste a Video URL or upload a Video file.');
      return;
    }

    if (isPreviewMode) {
      setSuccess(`Sample UI Preview: "${form.title}" validated (connect Spring Boot backend to submit live).`);
      return;
    }

    const formData = new FormData();
    formData.append('title', form.title.trim());
    formData.append('description', form.description.trim());
    formData.append('topic', form.topic);
    formData.append('language', form.language);
    formData.append('learningLevel', form.learningLevel);
    formData.append('minInternetSpeed', form.minInternetSpeed);
    formData.append('resourceType', isPdfMode ? 'PDF' : 'VIDEO');
    formData.append('type', isPdfMode ? 'PDF' : 'VIDEO');

    if (!isPdfMode && form.videoUrl.trim()) {
      formData.append('videoUrl', form.videoUrl.trim());
    }
    if (selectedFile) {
      formData.append('file', selectedFile);
    }

    setSubmitting(true);
    setUploadProgress(0);
    try {
      await contributorService.createResource(formData, (progressEvent) => {
        if (progressEvent.total) {
          setUploadProgress(Math.round((progressEvent.loaded * 100) / progressEvent.total));
        }
      });
      setSuccess(`${isPdfMode ? 'PDF' : 'Video'} resource submitted for review!`);
      setForm((prev) => ({ ...prev, title: '', description: '', videoUrl: '' }));
      setSelectedFile(null);
      setUploadProgress(0);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to submit resource.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="op-panel-card mx-auto w-100" style={{ maxWidth: 780 }}>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-sm btn-light border rounded-circle p-2"
            onClick={() => navigate('/contributor/dashboard')}
            aria-label="Back to Contributor Home"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h4 className="fw-bold mb-0">{isPdfMode ? 'Upload PDF' : 'Upload Video'}</h4>
            <small className="text-muted">
              {isPdfMode
                ? 'Submit a PDF study guide or notes via multipart upload'
                : 'Submit a video link or upload a video file via multipart upload'}
            </small>
          </div>
        </div>
      </div>

      <StateAlert type="danger" message={error} onDismiss={() => setError('')} />
      <StateAlert
        type="success"
        message={success}
        actionLabel="View My Content"
        onAction={() => navigate('/contributor/resources')}
        onDismiss={() => setSuccess('')}
      />

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-12">
            <label className="form-label fw-semibold">
              Title <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              name="title"
              className="form-control op-input"
              placeholder={isPdfMode ? 'Enter PDF title...' : 'Enter video title...'}
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              name="description"
              rows={3}
              className="form-control op-input"
              placeholder="Briefly describe what learners will gain from this resource..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Topic</label>
            <select name="topic" className="form-select op-input" value={form.topic} onChange={handleChange}>
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Language</label>
            <select name="language" className="form-select op-input" value={form.language} onChange={handleChange}>
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Learner Level</label>
            <select
              name="learningLevel"
              className="form-select op-input"
              value={form.learningLevel}
              onChange={handleChange}
            >
              {LEARNING_LEVELS.map((lvl) => (
                <option key={lvl.value} value={lvl.value}>
                  {lvl.label} ({lvl.subtitle})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Minimum Internet Speed</label>
            <select
              name="minInternetSpeed"
              className="form-select op-input"
              value={form.minInternetSpeed}
              onChange={handleChange}
            >
              {INTERNET_SPEEDS.map((sp) => (
                <option key={sp.value} value={sp.value}>
                  {sp.label}
                </option>
              ))}
            </select>
          </div>

          {!isPdfMode && (
            <div className="col-12">
              <label className="form-label fw-semibold">Video Link (Optional if uploading video file)</label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Link2 size={16} className="text-muted" />
                </span>
                <input
                  type="url"
                  name="videoUrl"
                  className="form-control op-input"
                  placeholder="Paste YouTube or hosted video link..."
                  value={form.videoUrl}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          <div className="col-12">
            <label className="form-label fw-semibold">
              {isPdfMode ? 'PDF File *' : 'Video File (Optional if Video Link provided)'}
            </label>
            <div
              role="button"
              tabIndex={0}
              className={`op-dropzone ${dragging ? 'dragging' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onKeyDown={(e) => {
                if (e.key === 'Enter') fileInputRef.current?.click();
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept={isPdfMode ? '.pdf,application/pdf' : 'video/*'}
                className="d-none"
                onChange={(e) => handleFileSelect(e.target.files?.[0])}
              />
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
                style={{
                  width: 52,
                  height: 52,
                  background: isPdfMode ? '#ffe9ec' : '#ecebff',
                  color: isPdfMode ? '#dc3545' : '#5c4df0',
                }}
              >
                {isPdfMode ? <FileText size={24} /> : <Video size={24} />}
              </div>
              {selectedFile ? (
                <div>
                  <div className="fw-bold" style={{ color: '#181a42' }}>
                    {selectedFile.name}
                  </div>
                  <small className="text-muted">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Click to replace
                  </small>
                </div>
              ) : (
                <div>
                  <div className="fw-semibold" style={{ color: '#2b2e5b' }}>
                    Drag & drop {isPdfMode ? 'PDF' : 'video'} here or click to upload
                  </div>
                  <small className="text-muted">
                    {isPdfMode ? 'Supports .pdf documents' : 'Supports MP4, WebM, MOV video files'}
                  </small>
                </div>
              )}
            </div>
          </div>

          {submitting && uploadProgress > 0 && (
            <div className="col-12">
              <div className="progress rounded-pill" style={{ height: 10 }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{ width: `${uploadProgress}%`, backgroundColor: '#5c4df0' }}
                />
              </div>
              <small className="text-muted">Uploading... {uploadProgress}%</small>
            </div>
          )}

          <div className="col-12 mt-4">
            <button
              type="submit"
              className="btn btn-openpath w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
              disabled={submitting}
            >
              <UploadCloud size={18} />
              {submitting ? 'Submitting Resource...' : 'Submit'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
