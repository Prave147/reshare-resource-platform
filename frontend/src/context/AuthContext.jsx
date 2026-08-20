import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { useSocket } from './SocketContext';

const AuthContext = createContext(null);

export const getRoleDashboardPath = (role) => {
  switch (role) {
    case 'ADMIN':
      return '/admin/dashboard';
    case 'PROVIDER':
      return '/provider/dashboard';
    case 'NGO':
      return '/ngo/dashboard';
    case 'DELIVERY_PARTNER':
      return '/delivery/dashboard';
    case 'INDIVIDUAL':
    default:
      return '/app/dashboard';
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('reshare_token') || null);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await authService.getMe();
          if (res.success) {
            setUser(res.data.user);
            setRole(res.data.role);
            if (socket) {
              socket.emit('join_user_room', res.data.user._id);
            }
          } else {
            logout();
          }
        } catch (error) {
          console.error('Auth verification failed:', error);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token, socket]);

  const login = async (email, password) => {
    const res = await authService.login({ email, password });
    if (res.success) {
      const { token: jwtToken, user: userData, role: userRole } = res.data;
      localStorage.setItem('reshare_token', jwtToken);
      setToken(jwtToken);
      setUser(userData);
      setRole(userRole);
      if (socket) {
        socket.emit('join_user_room', userData._id);
      }
      return { success: true, redirectPath: getRoleDashboardPath(userRole) };
    }
    return res;
  };

  const register = async (formData) => {
    const res = await authService.register(formData);
    if (res.success) {
      const { token: jwtToken, user: userData, role: userRole } = res.data;
      localStorage.setItem('reshare_token', jwtToken);
      setToken(jwtToken);
      setUser(userData);
      setRole(userRole);
      if (socket) {
        socket.emit('join_user_room', userData._id);
      }
      return { success: true, redirectPath: getRoleDashboardPath(userRole) };
    }
    return res;
  };

  const logout = () => {
    if (socket && user) {
      socket.emit('leave_user_room', user._id);
    }
    localStorage.removeItem('reshare_token');
    setToken(null);
    setUser(null);
    setRole(null);
  };

  const updateUserProfile = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        token,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        updateUserProfile,
        getRoleDashboardPath
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
