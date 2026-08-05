import { useEffect } from 'react';

/**
 * Glass navbar: adds `.scrolled` once the page has scrolled past 24 px
 * (verbatim behaviour from the landing/login pages).
 */
export function useNavGlass(navRef: React.RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const onScroll = (): void => {
      nav.classList.toggle('scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [navRef]);
}
