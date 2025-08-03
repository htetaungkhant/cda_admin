'use client';

import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';

import { AppError } from '@/services/client/api-client';
import { authService } from '@/services/client/auth-service';
import type { AuthState, LoginCredentials } from '@/types/auth';

// Auth Context
interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider Component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: true,
    error: null,
  });

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const user = authService.getCurrentUser();
        const isAuthenticated = authService.isAuthenticated();
        
        setState({
          user,
          isAuthenticated,
          loading: false,
          error: null,
        });
      } catch (error) {
        setState({
          user: null,
          isAuthenticated: false,
          loading: false,
          error: error instanceof Error ? error.message : 'Authentication initialization failed',
        });
      }
    };

    initializeAuth();
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      await authService.login(credentials);
      const user = authService.getCurrentUser();
      
      setState({
        user,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof AppError 
        ? error.message 
        : 'Login failed';
        
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      await authService.logout();
      setState({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      });
    } catch (error) {
      // Even if logout fails, clear the local state
      setState({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: error instanceof Error ? error.message : 'Logout failed',
      });
    }
  }, []);

  const refreshToken = useCallback(async () => {
    try {
      await authService.refreshAccessToken();
      const user = authService.getCurrentUser();
      
      setState(prev => ({
        ...prev,
        user,
        isAuthenticated: true,
        error: null,
      }));
    } catch (error) {
      setState({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: error instanceof Error ? error.message : 'Token refresh failed',
      });
    }
  }, []);

  const value: AuthContextType = {
    ...state,
    login,
    logout,
    refreshToken,
  };

  return React.createElement(
    AuthContext.Provider,
    { value },
    children
  );
}

// Auth Hook
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Custom hook for async operations with error handling
export function useAsyncOperation() {
  const [state, setState] = useState({ 
    loading: false, 
    error: null as string | null 
  });

  const execute = useCallback(async (operation: () => Promise<unknown>) => {
    setState({ loading: true, error: null });

    try {
      const result = await operation();
      setState({ loading: false, error: null });
      return result;
    } catch (error) {
      const errorMessage = error instanceof AppError 
        ? error.message 
        : 'Operation failed';
      setState({ loading: false, error: errorMessage });
      throw error;
    }
  }, []);

  return { ...state, execute };
}
