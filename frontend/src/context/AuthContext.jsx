import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import authService from '../services/authService';
import { PREVIEW_MODE_KEY, ROLE_DASHBOARDS, ROLES } from '../utils/constants';
import { SAMPLE_PREVIEW_USERS } from '../utils/samplePreviewData';
import {
  clearAuthStorage,
  extractAccessToken,
  extractUserFromResponse,
  getStoredToken,
  getStoredUser,
  isTokenExpired,
  setStoredToken,
  setStoredUser,
} from '../utils/tokenUtils';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getStoredToken());
  const [previewRole, setPreviewRole] = useState(() => {
    const saved = sessionStorage.getItem(PREVIEW_MODE_KEY);
    return saved && Object.values(ROLES).includes(saved) ? saved : null;
  });
  const [loading, setLoading] = useState(true);
  const [sessionNotice, setSessionNotice] = useState('');

  const isPreviewMode = Boolean(previewRole);

  const clearSession = useCallback(() => {
    clearAuthStorage();
    sessionStorage.removeItem(PREVIEW_MODE_KEY);
    setToken(null);
    setUser(null);
    setPreviewRole(null);
  }, []);

  const refreshCurrentUser = useCallback(async () => {
    const activeToken = getStoredToken();
    if (!activeToken) {
      setLoading(false);
      return null;
    }

    if (isTokenExpired(activeToken)) {
      clearSession();
      setSessionNotice('Your session expired. Please sign in again.');
      setLoading(false);
      return null;
    }

    try {
      const meResponse = await authService.getMe();
      const extracted = extractUserFromResponse(meResponse);
      if (extracted) {
        setUser(extracted);
        setStoredUser(extracted, Boolean(localStorage.getItem('openpath_access_token')));
      }
      return extracted;
    } catch (error) {
      // Only clear session on explicit auth failure; preserve token on transient network outage
      if (error.response?.status === 401 || error.response?.status === 403) {
        clearSession();
        setSessionNotice('Your session is invalid or expired. Please login again.');
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, [clearSession]);

  useEffect(() => {
    refreshCurrentUser();
  }, [refreshCurrentUser]);

  useEffect(() => {
    const handleUnauthorized = (event) => {
      clearSession();
      const reason = event?.detail?.reason;
      setSessionNotice(
        reason === 'expired'
          ? 'Your session has expired. Please login again.'
          : 'Unauthorized or expired session. Please login again.'
      );
    };

    window.addEventListener('openpath:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('openpath:unauthorized', handleUnauthorized);
  }, [clearSession]);

  const login = useCallback(async ({ email, password, rememberMe = true, expectedRole = null }) => {
    setSessionNotice('');
    sessionStorage.removeItem(PREVIEW_MODE_KEY);
    setPreviewRole(null);

    const responseData = await authService.login({ email, password });
    const accessToken = extractAccessToken(responseData);

    if (!accessToken) {
      throw new Error('Login succeeded but no JWT access token was found in the response.');
    }

    setStoredToken(accessToken, rememberMe);
    setToken(accessToken);

    let authenticatedUser = extractUserFromResponse(responseData);
    if (!authenticatedUser || !authenticatedUser.role) {
      const meData = await authService.getMe();
      authenticatedUser = extractUserFromResponse(meData);
    }

    if (!authenticatedUser || !authenticatedUser.role) {
      clearAuthStorage();
      setToken(null);
      throw new Error('Unable to determine user role from backend authentication response.');
    }

    if (expectedRole && authenticatedUser.role !== expectedRole) {
      // Still allow login but inform caller of role mismatch or let role-based redirect take them to their actual dashboard
    }

    setStoredUser(authenticatedUser, rememberMe);
    setUser(authenticatedUser);

    return {
      user: authenticatedUser,
      redirectPath: ROLE_DASHBOARDS[authenticatedUser.role] || '/',
    };
  }, []);

  const registerLearner = useCallback(async (payload) => {
    setSessionNotice('');
    const responseData = await authService.register(payload);

    // If backend returns JWT immediately on register, authenticate right away
    const accessToken = extractAccessToken(responseData);
    if (accessToken) {
      setStoredToken(accessToken, true);
      setToken(accessToken);
      let registeredUser = extractUserFromResponse(responseData);
      if (!registeredUser || !registeredUser.role) {
        const meData = await authService.getMe();
        registeredUser = extractUserFromResponse(meData);
      }
      if (registeredUser) {
        setStoredUser(registeredUser, true);
        setUser(registeredUser);
      }
      return { autoAuthenticated: true, data: responseData, user: registeredUser };
    }

    return { autoAuthenticated: false, data: responseData };
  }, []);

  const logout = useCallback(async () => {
    try {
      if (getStoredToken() && !isPreviewMode) {
        await authService.logout();
      }
    } catch {
      // Clear local JWT even if backend logout fails or is unreachable
    } finally {
      clearSession();
    }
  }, [clearSession, isPreviewMode]);

  const enterPreviewMode = useCallback((role) => {
    if (!Object.values(ROLES).includes(role)) return;
    clearAuthStorage();
    setToken(null);
    sessionStorage.setItem(PREVIEW_MODE_KEY, role);
    setPreviewRole(role);
    setUser(SAMPLE_PREVIEW_USERS[role]);
    setSessionNotice('');
  }, []);

  const exitPreviewMode = useCallback(() => {
    sessionStorage.removeItem(PREVIEW_MODE_KEY);
    setPreviewRole(null);
    setUser(getStoredUser());
    setToken(getStoredToken());
  }, []);

  const effectiveUser = isPreviewMode ? SAMPLE_PREVIEW_USERS[previewRole] : user;
  const isAuthenticated = Boolean((token && effectiveUser) || isPreviewMode);

  const value = useMemo(
    () => ({
      user: effectiveUser,
      token,
      role: effectiveUser?.role || null,
      isAuthenticated,
      isPreviewMode,
      previewRole,
      loading,
      sessionNotice,
      clearSessionNotice: () => setSessionNotice(''),
      login,
      registerLearner,
      logout,
      refreshCurrentUser,
      enterPreviewMode,
      exitPreviewMode,
    }),
    [
      effectiveUser,
      token,
      isAuthenticated,
      isPreviewMode,
      previewRole,
      loading,
      sessionNotice,
      login,
      registerLearner,
      logout,
      refreshCurrentUser,
      enterPreviewMode,
      exitPreviewMode,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
