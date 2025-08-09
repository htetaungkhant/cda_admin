import React from 'react';

import { redirect } from 'next/navigation';

import { ClientWelcomeWrapper } from '@/components/client/client-welcome-wrapper';
import { getCurrentUserServer } from '@/lib/server/server-auth';

export const dynamic = 'force-dynamic';

export default async function WelcomePage() {
  // Fetch user data server-side for SSR
  const initialUser = await getCurrentUserServer();

  // Redirect to login if user is not authenticated
  if (!initialUser) {
    redirect('/login');
  }

  return <ClientWelcomeWrapper initialUser={initialUser} />;
}
