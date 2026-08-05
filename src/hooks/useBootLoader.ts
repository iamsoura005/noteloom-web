import { useEffect, useState } from 'react';

/**
 * Keeps the honeycomb loader on screen for at least `minMs` from mount
 * (mirrors the source pages' 3000 ms boot loader), then fades it out and
 * unlocks body scroll. Only the initial mount shows the loader — route
 * changes do not re-trigger it.
 */
export function useBootLoader(minMs = 3000): boolean {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const start = performance.now();
    document.body.classList.add('lock');

    const finish = (): void => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minMs - elapsed);
      window.setTimeout(() => {
        setBooted(true);
        document.body.classList.remove('lock');
      }, wait);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish);
    }
    return () => window.removeEventListener('load', finish);
  }, [minMs]);

  return booted;
}
