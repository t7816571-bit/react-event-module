'use client';

import { Toaster } from './toaster';
import { ToastContextProvider } from './toast-context';

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <ToastContextProvider>
      {children}
      <Toaster />
    </ToastContextProvider>
  );
}
