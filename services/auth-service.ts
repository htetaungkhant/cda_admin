import { tokenStorage } from '@/lib/token-storage';
import type { 
  LoginCredentials, 
  LoginResponse, 
  User,
  RefreshTokenRequest,
  RefreshTokenResponse 
} from '@/types/auth';

import { apiClient, AppError } from './api-client';

class AuthService {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await apiClient.login(credentials);
      
      // Store tokens securely
      tokenStorage.setAccessToken(response.token);
      tokenStorage.setRefreshToken(response.refreshToken);
      
      // Extract and store user data
      const userData: User = {
        id: this.extractUserIdFromToken(response.token),
        username: response.username,
        email: response.email,
        createdAt: response.createdAt,
        updatedAt: response.updatedAt,
      };
      
      tokenStorage.setUserData(userData);
      
      return response;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Login failed', 401);
    }
  }

  async logout(): Promise<void> {
    try {
      // Clear stored tokens and user data
      tokenStorage.clearTokens();
    } catch {
      // Even if logout request fails, clear local storage
      tokenStorage.clearTokens();
      throw new AppError('Logout failed', 500);
    }
  }

  async refreshAccessToken(): Promise<string> {
    const refreshToken = tokenStorage.getRefreshToken();
    
    if (!refreshToken) {
      throw new AppError('No refresh token available', 401);
    }

    try {
      const refreshTokenData: RefreshTokenRequest = { refreshToken };
      const response: RefreshTokenResponse = await apiClient.refreshToken(refreshTokenData);
      
      // Update stored access token
      tokenStorage.setAccessToken(response.token);
      
      return response.token;
    } catch {
      // If refresh fails, clear all tokens
      tokenStorage.clearTokens();
      throw new AppError('Token refresh failed', 401);
    }
  }

  getCurrentUser(): User | null {
    return tokenStorage.getUserData();
  }

  isAuthenticated(): boolean {
    const user = this.getCurrentUser();
    const hasTokens = tokenStorage.hasValidTokens();
    return !!(user && hasTokens);
  }

  private extractUserIdFromToken(token: string): string {
    try {
      // Decode JWT payload (basic implementation)
      const payload = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(payload));
      return decodedPayload.id || '';
    } catch {
      return '';
    }
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(payload));
      const currentTime = Date.now() / 1000;
      return decodedPayload.exp < currentTime;
    } catch {
      return true;
    }
  }

  async ensureValidToken(): Promise<string | null> {
    const accessToken = tokenStorage.getAccessToken();
    
    if (!accessToken) {
      return null;
    }

    if (this.isTokenExpired(accessToken)) {
      try {
        return await this.refreshAccessToken();
      } catch {
        return null;
      }
    }

    return accessToken;
  }
}

export const authService = new AuthService();
