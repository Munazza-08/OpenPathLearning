import { API_BASE_URL } from './constants';

export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return fallback;
  if (typeof error === 'string') return error;

  if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
    return `Cannot reach the backend server at ${API_BASE_URL}. Start your Spring Boot server or enable Sample UI Preview to inspect layouts.`;
  }

  const data = error.response?.data;
  if (typeof data === 'string' && data.trim()) return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.map((e) => e.defaultMessage || e.message || String(e)).join(', ');
  }

  return error.message || fallback;
}

export function isNetworkError(error) {
  return Boolean(error && (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response));
}

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeTime(value) {
  if (!value) return 'Recently';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  return formatDate(value);
}

export function resolveResourceMediaUrl(pathOrUrl) {
  if (!pathOrUrl) return '';
  if (/^https?:\/\//i.test(pathOrUrl) || pathOrUrl.startsWith('blob:')) {
    return pathOrUrl;
  }
  const base = API_BASE_URL.replace(/\/$/, '');
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${normalized}`;
}

export function getYouTubeEmbedUrl(url) {
  if (!url || typeof url !== 'string') return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) return url;
      const v = parsed.searchParams.get('v');
      return v ? `https://www.youtube.com/embed/${v}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function unwrapList(data, keys = ['content', 'items', 'resources', 'data', 'results']) {
  if (Array.isArray(data)) return data;
  if (!data || typeof data !== 'object') return [];
  for (const key of keys) {
    if (Array.isArray(data[key])) return data[key];
  }
  if (data.data && typeof data.data === 'object') {
    for (const key of keys) {
      if (Array.isArray(data.data[key])) return data.data[key];
    }
  }
  return [];
}

export function normalizeResource(item) {
  if (!item || typeof item !== 'object') return null;
  const rawType = (item.resourceType || item.type || item.contentType || '').toString().toUpperCase();
  const hasPdf = rawType.includes('PDF') || Boolean(item.pdfUrl) || (item.fileUrl || '').toLowerCase().endsWith('.pdf');
  const resolvedType = hasPdf ? 'PDF' : 'VIDEO';

  return {
    ...item,
    id: item.id ?? item.resourceId,
    title: item.title || 'Untitled Resource',
    description: item.description || '',
    topic: item.topic || item.category || 'General',
    language: item.language || 'English',
    learningLevel: item.learningLevel || item.level || 'MEDIUM',
    minInternetSpeed: item.minInternetSpeed || item.internetSpeed || item.requiredSpeed || '5 Mbps',
    type: resolvedType,
    status: (item.status || 'PENDING').toUpperCase(),
    videoUrl: item.videoUrl || item.externalUrl || (!hasPdf ? item.fileUrl : '') || '',
    fileUrl: item.fileUrl || item.pdfUrl || item.downloadUrl || '',
    contributorName:
      item.contributorName || item.authorName || item.uploadedBy?.name || item.contributor?.name || 'Contributor',
    createdAt: item.createdAt || item.uploadedAt || item.submittedAt,
    reviewerComment: item.reviewerComment || item.feedback || item.comments || item.reason || '',
  };
}
