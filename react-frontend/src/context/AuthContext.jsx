import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from local storage token
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Fetch current user details from API
          const response = await authService.getMe();
          if (response.success && response.user) {
            const fetchedUser = response.user;
            setUser(fetchedUser);

            const instId = fetchedUser.instituteId || fetchedUser.profile?.instituteId;
            const brId = fetchedUser.branchId || fetchedUser.profile?.branchId;

            if (instId && instId !== 'undefined') {
              localStorage.setItem('instituteId', instId);
            }
            if (brId && brId !== 'undefined') {
              localStorage.setItem('branchId', brId);
            }
          } else {
            // Token expired or invalid
            logout();
          }
        } catch (error) {
          console.error('Initial profile fetch failed:', error);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    try {
      let response;
      if (credentials.role === 'student') {
        response = await authService.studentLogin({ email: credentials.email, password: credentials.password });
      } else if (credentials.role === 'teacher') {
        response = await authService.teacherLogin({ email: credentials.email, password: credentials.password });
      } else {
        response = await authService.login({ email: credentials.email, password: credentials.password });
      }

      if (response.success) {
        const { token, user: loggedUser } = response;
        
        // Save to local storage
        localStorage.setItem('token', token);
        
        const instId = loggedUser.instituteId || loggedUser.profile?.instituteId;
        const brId = loggedUser.branchId || loggedUser.profile?.branchId;

        if (instId && instId !== 'undefined') {
          localStorage.setItem('instituteId', instId);
        }
        if (brId && brId !== 'undefined') {
          localStorage.setItem('branchId', brId);
        }

        setUser(loggedUser);
        setLoading(false);
        return { success: true, user: loggedUser };
      }
      setLoading(false);
      return { success: false, message: response.message || 'Login failed' };
    } catch (error) {
      setLoading(false);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Invalid email or password' 
      };
    }
  };

  const signup = async (userData) => {
    setLoading(true);
    try {
      const response = await authService.signup(userData);
      if (response.success && response.user) {
        const { token, user: loggedUser } = response;
        
        // Save to local storage
        localStorage.setItem('token', token);

        const instId = loggedUser.instituteId || loggedUser.profile?.instituteId;
        const brId = loggedUser.branchId || loggedUser.profile?.branchId;

        if (instId && instId !== 'undefined') {
          localStorage.setItem('instituteId', instId);
        }
        if (brId && brId !== 'undefined') {
          localStorage.setItem('branchId', brId);
        }

        setUser(loggedUser);
        setLoading(false);
        return { success: true, user: loggedUser };
      }
      setLoading(false);
      return { success: false, message: response.message || 'Registration failed' };
    } catch (error) {
      setLoading(false);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Email already exists or invalid registration data' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('instituteId');
    localStorage.removeItem('branchId');
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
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
