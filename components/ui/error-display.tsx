'use client';

import React from 'react';

import { AlertCircle, X } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/shared/utils';

interface ErrorDisplayProps {
  error: string | null;
  onDismiss?: () => void;
  className?: string;
}

export function ErrorDisplay({ error, onDismiss, className }: ErrorDisplayProps) {
  if (!error) return null;

  // Check if error contains multiple messages (separated by commas)
  const errorMessages = error.includes(',') 
    ? error.split(',').map(msg => msg.trim()).filter(Boolean)
    : [error];

  const isMultipleErrors = errorMessages.length > 1;

  return (
    <Alert variant="destructive" className={cn("relative", className)}>
      <AlertCircle className="h-4 w-4" />
      <AlertDescription>
        {isMultipleErrors ? (
          <div className="space-y-1">
            <div className="font-medium">Multiple validation errors:</div>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {errorMessages.map((message, index) => (
                <li key={index}>{message}</li>
              ))}
            </ul>
          </div>
        ) : (
          <span>{error}</span>
        )}
      </AlertDescription>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="absolute top-2 right-2 p-1 hover:bg-red-100 rounded transition-colors"
          aria-label="Dismiss error"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </Alert>
  );
}
