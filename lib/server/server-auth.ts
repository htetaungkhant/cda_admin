import { cookies } from 'next/headers';

import type { User } from '@/types/auth';

/**
 * Server Action to get current user data from server-side
 * This maintains SSR while providing user authentication state
 */
export async function getCurrentUserServer(): Promise<User | null> {
  try {
    // In a real app, you would validate the token server-side
    // For now, we'll simulate getting user data from cookies or server state
    const cookieStore = await cookies();
    const userDataCookie = cookieStore.get('user_data');
    
    if (userDataCookie?.value) {
      try {
        return JSON.parse(userDataCookie.value) as User;
      } catch {
        return null;
      }
    }
    
    // If no cookie, return null (user should be redirected to login)
    return null;
  } catch (error) {
    console.error('Error getting user from server:', error);
    return null;
  }
}

/**
 * Server Action to check if user is authenticated server-side
 */
export async function isAuthenticatedServer(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('access_token');
    const refreshToken = cookieStore.get('refresh_token');
    
    return !!(accessToken?.value && refreshToken?.value);
  } catch {
    return false;
  }
}
