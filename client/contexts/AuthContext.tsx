import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, AuthResponse } from '@shared/auth';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, firstName: string, lastName: string, role?: 'user' | 'admin', cnic?: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on app start
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
      fetchCurrentUser(savedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  const parseJsonSafe = async <T = any>(response: Response): Promise<{ ok: boolean; status: number; data: T | null; error: string | null }> => {
    const status = response.status;
    const ok = response.ok;
    try {
      const text = await response.text();
      if (!text) return { ok, status, data: null, error: null };
      const data = JSON.parse(text) as T;
      return { ok, status, data, error: null };
    } catch (e: any) {
      return { ok, status, data: null, error: e?.message || 'Invalid JSON response' };
    }
  };

  const fetchCurrentUser = async (authToken: string) => {
    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      const { ok, data } = await parseJsonSafe<AuthResponse>(response);
      if (ok && data?.success && data.data) {
        setUser(data.data.user);
      } else if (!ok) {
        localStorage.removeItem('token');
        setToken(null);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      localStorage.removeItem('token');
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const { ok, data, error } = await parseJsonSafe<AuthResponse>(response);
    if (!ok || !data?.success) {
      throw new Error(data?.message || error || `Login failed (status ${response.status})`);
    }

    if (data.data) {
      setUser(data.data.user);
      setToken(data.data.token);
      localStorage.setItem('token', data.data.token);
    }
  };

  const register = async (email: string, password: string, firstName: string, lastName: string, role: 'user' | 'admin' = 'user', cnic?: string) => {
    const body: any = { email, password, firstName, lastName, role };
    if (role === 'admin' && cnic) {
      body.cnic = cnic;
    }

    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    const { ok, data, error } = await parseJsonSafe<AuthResponse>(response);

    if (!ok || !data?.success) {
      throw new Error(data?.message || error || `Registration failed (status ${response.status})`);
    }

    if (data.data) {
      setUser(data.data.user);
      setToken(data.data.token);
      localStorage.setItem('token', data.data.token);
    }
  };

  const logout = async () => {
    try {
      // Call logout API to mark user as offline
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem('token');
    }
  };

  const updateUser = (userData: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  };

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
