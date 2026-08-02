import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { authApi } from '../services/api';
import { storage } from '../utils/storage';
import { isTokenExpired } from '../utils/jwt';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => storage.get('hv_user', null));
  const [token, setToken] = useState(() => storage.get('hv_token', null));
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    storage.remove('hv_token');
    storage.remove('hv_user');
    setToken(null);
    setUser(null);
    toast.success('Successfully logged out.');
  }, []);

  // Token expiration monitor
  useEffect(() => {
    if (token) {
      if (isTokenExpired(token)) {
        toast.error('Session expired. Please log in again.');
        logout();
      }
    }
    setLoading(false);
  }, [token, logout]);

  const login = async (email, password) => {
    try {
      const response = await authApi.login(email, password);
      setToken(response.token);
      setUser(response.user);
      storage.set('hv_token', response.token);
      storage.set('hv_user', response.user);
      toast.success(`Welcome back, ${response.user.name}!`);
      return response.user;
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Please check your credentials.';
      toast.error(msg);
      throw error;
    }
  };

  const updateUserProfile = (updatedFields) => {
    const newUserData = { ...user, ...updatedFields };
    setUser(newUserData);
    storage.set('hv_user', newUserData);
    toast.success('Profile updated successfully.');
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token && !isTokenExpired(token),
    loading,
    login,
    logout,
    updateUserProfile,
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
