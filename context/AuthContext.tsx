import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useRouter, useSegments } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { User } from '@/types';

const STORAGE_KEY = 'tailor_auth_user';

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  const loadUser = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load user:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  useEffect(() => {
    const inAuthGroup = segments[0] === 'auth';

    if (isLoading) return;

    if (!user && !inAuthGroup) {
      router.replace('/auth/login' as any);
    } else if (user && inAuthGroup) {
      router.replace('/main/dashboard' as any);
    }
  }, [user, segments, isLoading, router]);

  const login = useCallback(async (
    mobileNumber: string,
    password: string,
    rememberMe: boolean = false
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const mockUser: User = {
        id: '1',
        name: 'Tailor Shop Owner',
        email: 'owner@tailorshop.com',
        mobileNumber,
        businessName: 'Elite Tailors',
        role: 'admin',
      };

      if (rememberMe) {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
      }
      setUser(mockUser);
      return { success: true };
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  }, []);

  const loginWithOTP = useCallback(async (
    mobileNumber: string,
    otp: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const mockUser: User = {
        id: '1',
        name: 'Tailor Shop Owner',
        email: 'owner@tailorshop.com',
        mobileNumber,
        businessName: 'Elite Tailors',
        role: 'admin',
      };

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return { success: true };
    } catch (error) {
      console.error('OTP login failed:', error);
      return { success: false, error: 'OTP verification failed.' };
    }
  }, []);

  const register = useCallback(async (
    name: string,
    email: string,
    mobileNumber: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const mockUser: User = {
        id: '1',
        name,
        email,
        mobileNumber,
        role: 'admin',
      };

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return { success: true };
    } catch (error) {
      console.error('Registration failed:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setUser(null);
      router.replace('/auth/login' as any);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }, [router]);

  const updateUser = useCallback(async (updates: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...updates };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    setUser(updatedUser);
  }, [user]);

  return useMemo(() => ({
    user,
    isLoading,
    login,
    loginWithOTP,
    register,
    logout,
    updateUser,
  }), [user, isLoading, login, loginWithOTP, register, logout, updateUser]);
});
