import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('parkspot_token');
      const storedUser = localStorage.getItem('parkspot_user');

      if (token && storedUser) {
        try {
          // Validate token by calling /me
          const response = await authService.getMe();
          const userData = response.data.user;
          setUser(mapUser(userData));
        } catch {
          // Token expired or invalid — try refresh
          try {
            const refreshResponse = await authService.refresh();
            const newToken = refreshResponse.data.accessToken;
            localStorage.setItem('parkspot_token', newToken);

            // Retry /me with new token
            const meResponse = await authService.getMe();
            setUser(mapUser(meResponse.data.user));
          } catch {
            // Refresh also failed — clear everything
            clearSession();
          }
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  /**
   * Map backend user response to frontend user shape
   */
  function mapUser(backendUser) {
    return {
      id: backendUser.id,
      name: backendUser.fullName,
      email: backendUser.email,
      phone: backendUser.phone,
      role: backendUser.role === 'owner' ? 'host' : backendUser.role === 'user' ? 'driver' : backendUser.role,
      isActive: backendUser.isActive,
      isEmailVerified: backendUser.isEmailVerified,
      lastLoginAt: backendUser.lastLoginAt,
      avatar: null,
    };
  }

  function saveSession(userData, accessToken) {
    localStorage.setItem('parkspot_token', accessToken);
    localStorage.setItem('parkspot_user', JSON.stringify(userData));
  }

  function clearSession() {
    localStorage.removeItem('parkspot_token');
    localStorage.removeItem('parkspot_user');
    setUser(null);
  }

  /**
   * Login with real API
   */
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const response = await authService.login(email, password);
      const { user: backendUser, accessToken } = response.data;

      const userData = mapUser(backendUser);
      setUser(userData);
      saveSession(userData, accessToken);

      toast.success(`Welcome back, ${userData.name}!`);
      return userData;
    } catch (error) {
      const message = error.response?.data?.error?.message || 'Invalid email or password';
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Signup with real API
   */
  const signup = async ({ name, email, phone, password, role }) => {
    setIsLoading(true);
    try {
      const response = await authService.signup({
        fullName: name,
        email,
        phone,
        password,
        role,
      });
      const { user: backendUser, accessToken } = response.data;

      const userData = mapUser(backendUser);
      setUser(userData);
      saveSession(userData, accessToken);

      toast.success(`Account created! Welcome, ${userData.name}!`);
      return userData;
    } catch (error) {
      const errorData = error.response?.data?.error;
      const message = errorData?.message || 'Signup failed. Please try again.';

      // If there are field-level errors, format them
      if (errorData?.details && Array.isArray(errorData.details)) {
        const fieldError = errorData.details[0];
        throw new Error(fieldError.message || message);
      }

      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logout
   */
  const logout = async () => {
    await authService.logout();
    clearSession();
    toast.success('Logged out successfully');
  };

  /**
   * Update user profile (for later use)
   */
  const updateProfile = async (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('parkspot_user', JSON.stringify(updatedUser));
    toast.success('Profile updated!');
    return updatedUser;
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    isDriver: user?.role === 'driver',
    isHost: user?.role === 'host',
    login,
    signup,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
