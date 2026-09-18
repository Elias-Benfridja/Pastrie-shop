import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { authApi } from '../lib/auth';
import { clearToken, getToken, setToken } from '../lib/api';

interface AdminPayload {
  id: number;
  username: string;
}

interface AuthContextValue {
  admin: AdminPayload | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function decodeToken(token: string): AdminPayload | null {
  try {
    // JWTs are three base64url segments; the middle one is the payload.
    // Decoding here is purely for displaying the username - the backend
    // is what actually verifies the signature on every protected request.
    const payload = token.split('.')[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as AdminPayload;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminPayload | null>(() => {
    const token = getToken();
    return token ? decodeToken(token) : null;
  });

  const login = async (username: string, password: string) => {
    const { token } = await authApi.login(username, password);
    setToken(token);
    setAdmin(decodeToken(token));
  };

  const logout = () => {
    clearToken();
    setAdmin(null);
  };

  const value = useMemo(
    () => ({ admin, isAuthenticated: admin !== null, login, logout }),
    [admin],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
