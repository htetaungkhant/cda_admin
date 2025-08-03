import { TOKEN_STORAGE_KEYS } from '@/lib/shared/constants';
import type { User } from '@/types/auth';

class TokenStorage {
  private isClient = typeof window !== 'undefined';

  setAccessToken(token: string): void {
    if (!this.isClient) return;
    localStorage.setItem(TOKEN_STORAGE_KEYS.ACCESS_TOKEN, token);
  }

  getAccessToken(): string | null {
    if (!this.isClient) return null;
    return localStorage.getItem(TOKEN_STORAGE_KEYS.ACCESS_TOKEN);
  }

  setRefreshToken(token: string): void {
    if (!this.isClient) return;
    localStorage.setItem(TOKEN_STORAGE_KEYS.REFRESH_TOKEN, token);
  }

  getRefreshToken(): string | null {
    if (!this.isClient) return null;
    return localStorage.getItem(TOKEN_STORAGE_KEYS.REFRESH_TOKEN);
  }

  setUserData(user: User): void {
    if (!this.isClient) return;
    localStorage.setItem(TOKEN_STORAGE_KEYS.USER_DATA, JSON.stringify(user));
  }

  getUserData(): User | null {
    if (!this.isClient) return null;
    const userData = localStorage.getItem(TOKEN_STORAGE_KEYS.USER_DATA);
    if (!userData) return null;
    
    try {
      return JSON.parse(userData) as User;
    } catch {
      return null;
    }
  }

  clearTokens(): void {
    if (!this.isClient) return;
    localStorage.removeItem(TOKEN_STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(TOKEN_STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(TOKEN_STORAGE_KEYS.USER_DATA);
  }

  hasValidTokens(): boolean {
    return !!(this.getAccessToken() && this.getRefreshToken());
  }
}

export const tokenStorage = new TokenStorage();
