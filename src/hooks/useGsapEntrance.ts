import { useEffect } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface EntranceOptions {
  /** elements animated with a staggered hero entrance (GSAP `from`) */
  heroTargets?: string;
  /** selectors revealed on scroll (`.card-h h2, .stats .stat, …`) */
  revealTargets?: string;
  /** extra hover-scaled buttons beyond `.btn` (e.g. `.cta`, `.role-btn`) */
  hoverExtra?: string;
  /** elements faded in after the boot loader (`.main`, `body`) */
  fadeInTarget?: string;
  /** seconds to wait after the loader before hero/demo entrances */
  delaySec?: number;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Fidelity port of each page's GSAP init: hero stagger, ScrollTrigger
 * reveals, button hover micro-interactions, and a post-loader body fade.
 */
export function useGsapEntrance(opts: EntranceOptions = {}): void {
  const {
    heroTargets,
    revealTargets,
    hoverExtra = '',
    fadeInTarget = 'body',
    delaySec = 0,
  } = opts;

  useEffect(() => {
    if (prefersReducedMotion()) return;

    if (heroTargets) {
      const hero = document.querySelector('.greet') ?? document.querySelector('.hero-copy');
      const els = hero ? hero.querySelectorAll(heroTargets) : [];
      if (els.length) {
        gsap.from(els, {
          y: 30, opacity: 0, duration: 0.8, stagger: 0.14, ease: 'power3.out',
          delay: delaySec, clearProps: 'transform,opacity',
        });
      }
    }

    if (revealTargets) {
      gsap.utils.toArray<Element>(revealTargets).forEach((el) => {
        gsap.from(el, {
          y: 24, opacity: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: el as Element, start: 'top 90%' },
          clearProps: 'transform,opacity',
        });
      });
    }

    const btns = gsap.utils.toArray<HTMLElement>(`.btn${hoverExtra ? ', ' + hoverExtra : ''}`);
    btns.forEach((btn) => {
      const grow = (): void => {
        gsap.to(btn, { scale: 1.03, duration: 0.18, ease: 'power2.out', transformOrigin: '50% 50%' });
      };
      const shrink = (): void => {
        gsap.to(btn, { scale: 1, duration: 0.18, ease: 'power2.out' });
      };
      btn.addEventListener('mouseenter', grow);
      btn.addEventListener('mouseleave', shrink);
      return () => {
        btn.removeEventListener('mouseenter', grow);
        btn.removeEventListener('mouseleave', shrink);
      };
    });

    gsap.fromTo(fadeInTarget, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: delaySec, ease: 'power1.out' });

    return () => {
      gsap.killTweensOf(fadeInTarget);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [heroTargets, revealTargets, hoverExtra, fadeInTarget, delaySec]);
}
