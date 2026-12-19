import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const getErrorMessage = (error, fallback) => {
  return error?.response?.data?.message || fallback;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common.Authorization;
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common.Authorization;
  };

  const loadUser = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${API_BASE_URL}/auth/me`);
      setUser(res.data.user);
    } catch (error) {
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const register = async (userData) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/register`, userData);
      return {
        success: true,
        message: res.data.message,
        requiresEmailVerification: Boolean(res.data.requiresEmailVerification),
        email: res.data.user?.email,
        devVerificationToken: res.data.devVerificationToken
      };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Registration failed')
      };
    }
  };

  const verifyEmail = async (tokenValue) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/auth/verify-email`, {
        params: { token: tokenValue }
      });
      return { success: true, message: res.data.message };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Email verification failed')
      };
    }
  };

  const resendVerification = async (email) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/resend-verification`, { email });
      return {
        success: true,
        message: res.data.message,
        devVerificationToken: res.data.devVerificationToken
      };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Could not resend verification email')
      };
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
      const { token: newToken, user: newUser, requiresGuideApproval } = res.data;

      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(newUser);

      return {
        success: true,
        user: newUser,
        requiresGuideApproval: Boolean(requiresGuideApproval)
      };
    } catch (error) {
      const payload = error?.response?.data || {};
      return {
        success: false,
        message: payload.message || 'Login failed',
        requiresEmailVerification: Boolean(payload.requiresEmailVerification),
        verificationEmailSent: Boolean(payload.verificationEmailSent),
        devVerificationToken: payload.devVerificationToken
      };
    }
  };

  const refreshUser = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/auth/me`);
      setUser(res.data.user);
      return { success: true, user: res.data.user };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Could not refresh user')
      };
    }
  };

  const updateProfile = async (userId, userData) => {
    try {
      const res = await axios.put(`${API_BASE_URL}/users/${userId}`, userData);
      setUser(res.data.user);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Update failed')
      };
    }
  };

  const changePassword = async (userId, currentPassword, newPassword) => {
    try {
      await axios.put(`${API_BASE_URL}/users/${userId}/change-password`, {
        currentPassword,
        newPassword
      });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Password change failed')
      };
    }
  };

  const uploadProfileImage = async (file) => {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await axios.post(`${API_BASE_URL}/upload/profile-image`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setUser((prev) => ({
        ...prev,
        profileImage: res.data.profileImage
      }));

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Image upload failed')
      };
    }
  };

  const requestGuideVerification = async (note = '') => {
    try {
      const res = await axios.post(`${API_BASE_URL}/users/guide-verification/request`, { note });
      await refreshUser();
      return {
        success: true,
        message: res.data.message,
        reviewWindowEndsAt: res.data.reviewWindowEndsAt
      };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Could not submit guide request'),
        reviewWindowEndsAt: error?.response?.data?.reviewWindowEndsAt
      };
    }
  };

  const getGuideVerificationStatus = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/users/guide-verification/status`);
      return { success: true, guide: res.data.guide };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Could not fetch guide status')
      };
    }
  };

  const value = useMemo(() => ({
    user,
    token,
    loading,
    isAuthenticated: Boolean(token),
    isEmailVerified: Boolean(user?.isVerified),
    register,
    verifyEmail,
    resendVerification,
    login,
    logout,
    refreshUser,
    updateProfile,
    changePassword,
    uploadProfileImage,
    requestGuideVerification,
    getGuideVerificationStatus,
    isTraveler: user?.role === 'user',
    isGuide: user?.role === 'guide',
    isAdmin: user?.role === 'admin',
    isSuperadmin: user?.role === 'superadmin'
  }), [user, token, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
