import React from 'react';

import { TokenMonitor } from '@/components/client/token-monitor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface User {
  username: string;
  email: string;
  updatedAt?: string;
}

interface ServerWelcomeContentProps {
  user: User | null;
}

export function ServerWelcomeContent({ user }: ServerWelcomeContentProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.username || 'User'}!
        </h1>
        <p className="text-gray-600 mt-2">
          Cambridge Driving Academy Admin Panel
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-gray-600">All systems operational</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Account Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-sm">
              <span className="text-gray-500">Email:</span>
              <span className="ml-2 font-medium text-gray-900">{user?.email || 'N/A'}</span>
            </div>
            <div className="text-sm">
              <span className="text-gray-500">Username:</span>
              <span className="ml-2 font-medium text-gray-900">{user?.username || 'N/A'}</span>
            </div>
            <div className="text-sm">
              <span className="text-gray-500">Last Login:</span>
              <span className="ml-2 font-medium text-gray-900">
                {user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'Unknown'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Admin features will be available here.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Token Monitor for Development/Debug */}
      <div className="mt-6">
        <TokenMonitor />
      </div>
    </div>
  );
}
