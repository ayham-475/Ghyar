'use client';

import React from 'react';
import { ToastProvider } from './useToast';
import { DialogProvider } from './useDialog';
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <DialogProvider>
        {children}
      </DialogProvider>
    </ToastProvider>
  );
}