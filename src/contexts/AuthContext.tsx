import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api, AdminUser, Permissions, FullAdminUser } from '../services/api';

interface AuthContextType {
  user: AdminUser | null;
  fullAdmin: FullAdminUser | null;
  token: string | null;
  permissions: Permissions | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
  refreshAdmin: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [fullAdmin, setFullAdmin] = useState<FullAdminUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [permissions, setPermissions] = useState<Permissions | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load auth data from localStorage on mount
    const storedUser = localStorage.getItem('admin_user');
    const storedFullAdmin = localStorage.getItem('full_admin_user');
    const storedToken = localStorage.getItem('admin_token');
    const storedPermissions = localStorage.getItem('admin_permissions');

    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
        if (storedFullAdmin) {
          setFullAdmin(JSON.parse(storedFullAdmin));
        }
        if (storedPermissions) {
          setPermissions(JSON.parse(storedPermissions));
        }
        // Fetch full admin details if we have token but not full admin
        if (storedToken && !storedFullAdmin && storedUser) {
          const userData = JSON.parse(storedUser);
          fetchFullAdminDetails(userData.id, storedToken);
        }
      } catch (error) {
        console.error('Error loading auth data:', error);
        localStorage.removeItem('admin_user');
        localStorage.removeItem('full_admin_user');
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_permissions');
      }
    }
    setLoading(false);
  }, []);

  const fetchFullAdminDetails = async (adminId: string, authToken: string) => {
    try {
      const response = await api.getAdmin(adminId, authToken);
      if (response.success && response.data) {
        setFullAdmin(response.data.admin);
        setPermissions(response.data.admin.permissions);
        localStorage.setItem('full_admin_user', JSON.stringify(response.data.admin));
        localStorage.setItem('admin_permissions', JSON.stringify(response.data.admin.permissions));
      }
    } catch (error) {
      console.error('Error fetching full admin details:', error);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await api.login({ email, password });
      
      if (response.success && response.data) {
        setUser(response.data.user);
        setToken(response.data.token);
        setPermissions(response.data.permissions);

        // Save to localStorage
        localStorage.setItem('admin_user', JSON.stringify(response.data.user));
        localStorage.setItem('admin_token', response.data.token);
        localStorage.setItem('admin_permissions', JSON.stringify(response.data.permissions));
        localStorage.setItem('tokenType', response.data.tokenType);
        localStorage.setItem('expiresIn', response.data.expiresIn);

        // Fetch full admin details
        await fetchFullAdminDetails(response.data.user.id, response.data.token);
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      throw error;
    }
  };

  const refreshAdmin = async () => {
    if (user && token) {
      await fetchFullAdminDetails(user.id, token);
    }
  };

  const logout = async () => {
    try {
      // Call logout API if we have a token
      if (token) {
        await api.logout(token);
      }
    } catch (error) {
      console.error('Error during logout API call:', error);
      // Continue with local logout even if API call fails
    } finally {
      // Clear local state regardless of API call result
      setUser(null);
      setFullAdmin(null);
      setToken(null);
      setPermissions(null);
      localStorage.removeItem('admin_user');
      localStorage.removeItem('full_admin_user');
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_permissions');
      localStorage.removeItem('tokenType');
      localStorage.removeItem('expiresIn');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        fullAdmin,
        token,
        permissions,
        isAuthenticated: !!user && !!token,
        login,
        logout,
        loading,
        refreshAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

