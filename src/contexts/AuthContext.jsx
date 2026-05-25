import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getErrorMessage } from '../utils/errorHandler';
import { clearAccessToken, emitSessionExpired, registerSessionExpiredHandler, setAccessToken } from '../services/api';
import { getMe, login as loginService, logout as logoutService, refreshToken } from '../services/auth.service';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessTokenState] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const syncAuthState = (nextUser, nextToken) => {
    setUser(nextUser || null);
    setAccessTokenState(nextToken || null);
    setAccessToken(nextToken || null);
    setIsAuthenticated(Boolean(nextUser && nextToken));
  };

  const clearAuthState = () => {
    syncAuthState(null, null);
    clearAccessToken();
    setError(null);
  };

  const refreshSession = async () => {
    try {
      const data = await refreshToken();
      const token = data?.accessToken || null;
      if (!token) throw new Error('Missing access token');
      setAccessToken(token);
      setAccessTokenState(token);
      const me = await getMe();
      const nextUser = me?.user || null;
      setUser(nextUser);
      setIsAuthenticated(Boolean(nextUser));
      return { user: nextUser, accessToken: token };
    } catch (refreshError) {
      clearAuthState();
      return null;
    }
  };

  const initializeAuth = async () => {
    setIsInitializing(true);
    try {
      await refreshSession();
    } finally {
      setIsInitializing(false);
    }
  };

  useEffect(() => {
    initializeAuth();
  }, []);

  useEffect(() => {
    const handleSessionExpired = async () => {
      await Promise.resolve();
      clearAuthState();
    };

    registerSessionExpiredHandler(handleSessionExpired);

    const listener = () => handleSessionExpired();
    window.addEventListener('softrent:session-expired', listener);
    return () => window.removeEventListener('softrent:session-expired', listener);
  }, []);

  const login = async (credentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await loginService(credentials);
      const nextUser = data?.user || null;
      const token = data?.accessToken || null;
      setAccessToken(token);
      syncAuthState(nextUser, token);
      return data;
    } catch (loginError) {
      const message = getErrorMessage(loginError);
      setError(message);
      throw loginError;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await logoutService();
    } catch {
      // ignore logout API failure, clear local auth regardless
    } finally {
      clearAuthState();
      setIsLoading(false);
    }
  };

  const updateUser = (partialUser) => {
    setUser((current) => ({ ...(current || {}), ...(partialUser || {}) }));
  };

  const hasRole = (role) => {
    if (!role) return false;
    const roles = Array.isArray(role) ? role : [role];
    return Boolean(user?.role && roles.includes(user.role));
  };

  const value = useMemo(
    () => ({
      user,
      accessToken,
      isAuthenticated,
      isInitializing,
      isLoading,
      error,
      login,
      logout,
      refreshSession,
      initializeAuth,
      updateUser,
      hasRole,
      clearAuthState,
    }),
    [user, accessToken, isAuthenticated, isInitializing, isLoading, error],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  return useContext(AuthContext);
}
