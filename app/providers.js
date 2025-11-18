'use client';

import { AppProvider } from '@/lib/AppContext';

export function Providers({ children }) {
  return <AppProvider>{children}</AppProvider>;
}
