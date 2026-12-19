import { ROLES, TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from './constants';

/**
 * Configurable JWT access token extractor.
 * Supports common Spring Boot login response shapes:
 * { token }, { accessToken }, { jwt }, or nested under { data: { ... } }.
 */
export function extractAccessToken(responseData) {
  if (!responseData || typeof responseData !== 'object') return null;

  const candidates = [
    responseData.accessToken,
    responseData.token,
    responseData.jwt,
    responseData.jwtToken,
    responseData.data?.accessToken,
    responseData.data?.token,
    responseData.data?.jwt,
  ];

  const found = candidates.find((val) => typeof val === 'string' && val.trim().length > 0);
  return found ? found.trim() : null;
}

/**
 * Normalizes role strings such as "ROLE_LEARNER", "learner", or ["LEARNER"].
 */
export function normalizeRole(rawRole) {
  if (!rawRole) return null;

  const value = Array.isArray(rawRole) ? rawRole[0] : rawRole;
  const text = typeof value === 'object' ? value?.authority || value?.name : String(value);
  if (!text) return null;

  const cleaned = text.toUpperCase().replace(/^ROLE_/, '').trim();
  if (Object.values(ROLES).includes(cleaned)) {
    return cleaned;
  }
  return cleaned;
}

/**
 * Extracts user object and normalized role from login or /api/auth/me payload.
 */
export function extractUserFromResponse(responseData) {
  if (!responseData || typeof responseData !== 'object') return null;

  const candidate =
    responseData.user && typeof responseData.user === 'object'
      ? responseData.user
      : responseData.data?.user && typeof responseData.data.user === 'object'
        ? responseData.data.user
        : responseData.data && typeof responseData.data === 'object' && !responseData.accessToken && !responseData.token
          ? responseData.data
          : responseData;

  const rawRole =
    candidate.role ||
    candidate.userRole ||
    candidate.roles ||
    candidate.authorities ||
    responseData.role ||
    responseData.roles;

  const normalizedRole = normalizeRole(rawRole);

  if (!candidate.email && !candidate.name && !candidate.fullName && !candidate.username && !normalizedRole) {
    return null;
  }

  return {
    ...candidate,
    name: candidate.name || candidate.fullName || candidate.username || candidate.email?.split('@')[0] || 'User',
    role: normalizedRole,
  };
}

export function decodeJwtPayload(token) {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = decodeURIComponent(
      atob(padded)
        .split('')
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function isTokenExpired(token) {
  const payload = decodeJwtPayload(token);
  if (!payload || !payload.exp) return false;
  return Date.now() >= payload.exp * 1000;
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY) || sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token, rememberMe = true) {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  if (!token) return;
  if (rememberMe) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  }
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_STORAGE_KEY) || sessionStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredUser(user, rememberMe = true) {
  localStorage.removeItem(USER_STORAGE_KEY);
  sessionStorage.removeItem(USER_STORAGE_KEY);
  if (!user) return;
  const serialized = JSON.stringify(user);
  if (rememberMe) {
    localStorage.setItem(USER_STORAGE_KEY, serialized);
  } else {
    sessionStorage.setItem(USER_STORAGE_KEY, serialized);
  }
}

export function clearAuthStorage() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
  sessionStorage.removeItem(USER_STORAGE_KEY);
}
