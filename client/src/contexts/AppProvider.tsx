import React, { type ReactNode } from 'react';
import { ThemeProvider } from './';
import { AuthProvider } from './';

interface AppProviderProps {
  children: ReactNode;
}

/**
 * Combines all context providers in the correct order
 * Add new providers here as needed
 */
export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  return (
    <ThemeProvider>
      <AuthProvider>{children}</AuthProvider>
    </ThemeProvider>
  );
};
