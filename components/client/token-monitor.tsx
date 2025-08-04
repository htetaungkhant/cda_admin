'use client';

import React, { useState, useEffect } from 'react';

import { Clock, RefreshCw, AlertTriangle } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AUTH_CONFIG } from '@/lib/shared/constants';
import { authService } from '@/services/client/auth-service';

interface TokenStatus {
  timeUntilExpiry: number | null;
  shouldRefresh: boolean;
  isExpired: boolean;
  sessionValid: boolean;
}

export function TokenMonitor() {
  const [tokenStatus, setTokenStatus] = useState<TokenStatus>({
    timeUntilExpiry: null,
    shouldRefresh: false,
    isExpired: false,
    sessionValid: false,
  });

  useEffect(() => {
    const updateTokenStatus = () => {
      const timeUntilExpiry = authService.getTimeUntilTokenExpiry();
      const timeUntilSessionExpiry = authService.getTimeUntilSessionExpiry();
      const isAuthenticated = authService.isAuthenticated();
      const sessionValid = authService.isSessionValid();
      
      let isExpired = false;
      let shouldRefresh = false;
      
      // Use session expiry time as primary indicator for short sessions
      const primaryTimeRemaining = timeUntilSessionExpiry !== null ? timeUntilSessionExpiry : timeUntilExpiry;
      
      if (primaryTimeRemaining !== null) {
        isExpired = primaryTimeRemaining <= 0;
        shouldRefresh = timeUntilExpiry !== null && timeUntilExpiry <= AUTH_CONFIG.TOKEN_REFRESH_THRESHOLD;
      }

      setTokenStatus({
        timeUntilExpiry: isAuthenticated ? primaryTimeRemaining : null,
        shouldRefresh,
        isExpired,
        sessionValid,
      });
    };

    // Update immediately
    updateTokenStatus();

    // Update every 30 seconds
    const interval = setInterval(updateTokenStatus, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (milliseconds: number): string => {
    if (milliseconds <= 0) return 'Expired';
    
    const minutes = Math.floor(milliseconds / (1000 * 60));
    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
    
    if (minutes > 60) {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}h ${remainingMinutes}m`;
    }
    
    return `${minutes}m ${seconds}s`;
  };

  const getStatusColor = (): string => {
    if (tokenStatus.isExpired) return 'text-red-600';
    if (tokenStatus.shouldRefresh) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getStatusIcon = () => {
    if (tokenStatus.isExpired) return <AlertTriangle className="w-4 h-4 text-red-600" />;
    if (tokenStatus.shouldRefresh) return <RefreshCw className="w-4 h-4 text-yellow-600" />;
    return <Clock className="w-4 h-4 text-green-600" />;
  };

  const getStatusText = (): string => {
    if (tokenStatus.isExpired) return 'Token Expired';
    if (tokenStatus.shouldRefresh) return 'Refresh Needed';
    return 'Token Valid';
  };

  if (tokenStatus.timeUntilExpiry === null) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-gray-600" />
            <span>Token Monitor</span>
          </CardTitle>
          <CardDescription>No active session</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          {getStatusIcon()}
          <span>Token Monitor</span>
        </CardTitle>
        <CardDescription>Authentication token status</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Status:</span>
          <span className={`text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Time until logout:</span>
          <span className={`text-sm font-mono ${getStatusColor()}`}>
            {formatTime(tokenStatus.timeUntilExpiry)}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Refresh threshold:</span>
          <span className="text-sm font-mono text-gray-600">
            {formatTime(AUTH_CONFIG.TOKEN_REFRESH_THRESHOLD)}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Session valid:</span>
          <span className={`text-sm font-medium ${tokenStatus.sessionValid ? 'text-green-600' : 'text-red-600'}`}>
            {tokenStatus.sessionValid ? 'Yes' : 'No'}
          </span>
        </div>
        
        {tokenStatus.shouldRefresh && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
            <p className="text-sm text-yellow-800">
              Token will be automatically refreshed soon
            </p>
          </div>
        )}
        
        {tokenStatus.isExpired && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <p className="text-sm text-red-800">
              Token has expired. Please log in again.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
