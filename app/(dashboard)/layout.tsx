import React from 'react';

import { redirect } from 'next/navigation';

import { Header } from '@/components/client/header';
import { Sidebar } from '@/components/client/sidebar';
import { isAuthenticatedServer } from '@/lib/server/server-auth';

// Server Component - SSR authentication check for better UX and SEO
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Server-side authentication check before rendering
  const isAuthenticated = await isAuthenticatedServer();
  
  if (!isAuthenticated) {
    // Server-side redirect to login if not authenticated
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="lg:pl-64">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-16 lg:pt-8">
          {children}
        </main>
      </div>
    </div>
  );
}
