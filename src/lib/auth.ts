import { Admin } from '../types';
import { API_BASE_URL } from './apiClient';

const ADMIN_STORAGE_KEY = 'photo_platform_admin';
const TOKEN_STORAGE_KEY = 'photo_platform_token';

export const saveAdmin = (admin: Admin, token: string) => {
  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admin));
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
};

export const getAdmin = (): Admin | null => {
  const adminStr = localStorage.getItem(ADMIN_STORAGE_KEY);
  return adminStr ? JSON.parse(adminStr) : null;
};

export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
};

export const logout = () => {
  localStorage.removeItem(ADMIN_STORAGE_KEY);
  localStorage.removeItem(TOKEN_STORAGE_KEY);
};

export const isAuthenticated = (): boolean => {
  return !!getToken();
};

export const adminLogin = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    let errorMessage = `Login failed with status ${response.status}`;
    try {
      const error = await response.json();
      errorMessage = error.error || errorMessage;
    } catch (e) {
      console.warn('Failed to parse login error response as JSON:', e);
    }
    throw new Error(errorMessage);
  }

  const data = await response.json();
  return data;
};
