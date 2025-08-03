'use client';

import React, { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { ServerWelcomeContent } from '@/components/server/server-welcome-content';
import { useAuth } from '@/hooks/use-auth';
import type { User } from '@/types/auth';

interface ClientWelcomeWrapperProps {
  initialUser: User | null;
}

export function ClientWelcomeWrapper({ initialUser }: ClientWelcomeWrapperProps) {
  const router = useRouter();
  const { user, isAuthenticated, loading } = useAuth();
  const [currentUser, setCurrentUser] = useState<User | null>(initialUser);

  // Update user data when auth state changes
  useEffect(() => {
    if (isAuthenticated && user) {
      setCurrentUser(user);
    } else if (!isAuthenticated && !loading) {
      setCurrentUser(null);
    }
  }, [user, isAuthenticated, loading]);

  // Client-side redirect fallback for unauthenticated users
  useEffect(() => {
    if (!loading && !isAuthenticated && !initialUser) {
      router.replace('/login');
    }
  }, [loading, isAuthenticated, initialUser, router]);

  // Additional redirect when user becomes unauthenticated (e.g., after logout)
  useEffect(() => {
    if (!loading && !isAuthenticated && !user) {
      router.replace('/login');
    }
  }, [loading, isAuthenticated, user, router]);

  // Use the current user state (from client) or fall back to initial user (from server)
  const displayUser = currentUser || initialUser;

  return <ServerWelcomeContent user={displayUser} />;
}
