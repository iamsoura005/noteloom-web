import { useEffect, useState } from 'react';

import type { ThemeMode } from '../types';

/**
 * Mirrors the source pages exactly: theme always starts dark and is never
 * persisted — `data-theme` on <html> flips between "dark" and "light".
 */
export function useTheme(): [ThemeMode, (next: ThemeMode) => void] {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return [theme, setTheme];
}
