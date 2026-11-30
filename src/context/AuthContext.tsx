import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (phone: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  loginWithTelegram: (telegramData: any) => Promise<{ success: boolean; requires_phone?: boolean; error?: string }>;
  updatePhone: (phone: string) => Promise<{ success: boolean; error?: string }>;
  isPhonePromptOpen: boolean;
  setIsPhonePromptOpen: (open: boolean) => void;
  register: (fullName: string, phone: string, pass: string, refCode?: string, onboarding?: any) => Promise<{ success: boolean; error?: string }>;
  saveOnboarding: (data: {
    goal: string;
    investment_plan_usd?: number;
    investment_strategy?: string;
    risk_tolerance?: string;
    experience_level?: string;
    answers?: Record<string, any>;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('xf_access_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isPhonePromptOpen, setIsPhonePromptOpen] = useState<boolean>(false);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/users/profile/');
      setUser(res.data);
      if (res.data?.has_real_phone === false) {
        setIsPhonePromptOpen(true);
      }
    } catch {
      setUser(null);
      localStorage.removeItem('xf_access_token');
      localStorage.removeItem('xf_refresh_token');
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
      setIsLoading(false);
    }
  }, [token]);

  const login = async (phone: string, pass: string) => {
    try {
      const cleanPhone = phone.trim().replace(/[^\d+]/g, '');
      const res = await api.post('/users/auth/login/', {
        phone: cleanPhone,
        password: pass,
      });
      const access = res.data.access;
      const refresh = res.data.refresh;
      localStorage.setItem('xf_access_token', access);
      localStorage.setItem('xf_refresh_token', refresh);
      setToken(access);
      setUser(res.data.user);
      if (res.data.user?.has_real_phone === false) {
        setIsPhonePromptOpen(true);
      }
      return { success: true };
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Telefon raqami yoki parol noto‘g‘ri.";
      return { success: false, error: msg };
    }
  };

  const loginWithTelegram = async (telegramData: any) => {
    try {
      const refCode = localStorage.getItem('xf_ref') || undefined;
      const res = await api.post('/users/auth/telegram/', {
        telegram_data: telegramData,
        ...telegramData,
        ref_code: refCode,
      });
      const access = res.data.access;
      const refresh = res.data.refresh;
      localStorage.setItem('xf_access_token', access);
      localStorage.setItem('xf_refresh_token', refresh);
      setToken(access);
      setUser(res.data.user);

      const requiresPhone = !!res.data.requires_phone;
      if (requiresPhone) {
        setIsPhonePromptOpen(true);
      }
      return { success: true, requires_phone: requiresPhone };
    } catch (err: any) {
      const msg = err.response?.data?.error || err.response?.data?.detail || "Telegram orqali kirishda xatolik yuz berdi.";
      return { success: false, error: msg };
    }
  };

  const updatePhone = async (phone: string) => {
    try {
      const res = await api.post('/users/profile/update-phone/', { phone });
      if (res.data?.access) {
        localStorage.setItem('xf_access_token', res.data.access);
        setToken(res.data.access);
      }
      if (res.data?.user) {
        setUser(res.data.user);
      }
      setIsPhonePromptOpen(false);
      return { success: true };
    } catch (err: any) {
      const msg = err.response?.data?.error || "Telefon raqamini saqlashda xatolik yuz berdi.";
      return { success: false, error: msg };
    }
  };

  const register = async (fullName: string, phone: string, pass: string, refCode?: string, onboarding?: any) => {
    try {
      const cleanPhone = phone.trim().replace(/[^\d+]/g, '');
      await api.post('/users/auth/register/', {
        full_name: fullName,
        phone: cleanPhone,
        password: pass,
        referral_code: refCode || undefined,
        onboarding: onboarding || undefined,
      });
      // Register bo'lgach darhol login qilish
      return await login(cleanPhone, pass);
    } catch (err: any) {
      const msg = err.response?.data?.phone?.[0] || err.response?.data?.detail || "Ro‘yxatdan o‘tishda xatolik yuz berdi.";
      return { success: false, error: msg };
    }
  };

  const saveOnboarding = async (data: {
    goal: string;
    investment_plan_usd?: number;
    investment_strategy?: string;
    risk_tolerance?: string;
    experience_level?: string;
    answers?: Record<string, any>;
  }) => {
    try {
      const res = await api.post('/users/profile/save-onboarding/', data);
      if (res.data?.user) {
        setUser(res.data.user);
      }
      return { success: true };
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Kvest ma'lumotlarini saqlashda xatolik.";
      return { success: false, error: msg };
    }
  };

  const logout = () => {
    localStorage.removeItem('xf_access_token');
    localStorage.removeItem('xf_refresh_token');
    setToken(null);
    setUser(null);
  };

  const refreshProfile = async () => {
    if (token) {
      await fetchProfile();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        loginWithTelegram,
        updatePhone,
        isPhonePromptOpen,
        setIsPhonePromptOpen,
        register,
        saveOnboarding,
        logout,
        refreshProfile,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'ADMIN',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

