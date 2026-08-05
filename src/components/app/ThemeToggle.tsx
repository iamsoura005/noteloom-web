import { useRef } from 'react';

import gsap from 'gsap';

import type { ThemeMode } from '../../types';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: (next: ThemeMode) => void;
}

/**
 * Brand sun/moon toggle. Unchecked = dark (moon + craters), checked =
 * light (sun rises). The same 180° GSAP spin as the source pages.
 */
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps): JSX.Element {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const checked = theme === 'light';

  const handleChange = (): void => {
    onToggle(checked ? 'dark' : 'light');
    const toggle = wrapRef.current?.querySelector('.toggle');
    if (toggle) {
      gsap.fromTo(
        toggle,
        { rotation: 0, scale: 1 },
        {
          rotation: 180, scale: 1.06, duration: 0.4, ease: 'power2.inOut',
          transformOrigin: '50% 50%',
          onComplete: () => gsap.set(toggle, { rotation: 0, scale: 1 }),
        },
      );
    }
  };

  return (
    <div className="toggleWrapper" ref={wrapRef}>
      <input
        className="input"
        id="dn"
        type="checkbox"
        checked={checked}
        onChange={handleChange}
      />
      <label className="toggle" htmlFor="dn">
        <span className="toggle__handler">
          <span className="crater crater--1" />
          <span className="crater crater--2" />
          <span className="crater crater--3" />
        </span>
        <span className="star star--1" />
        <span className="star star--2" />
        <span className="star star--3" />
        <span className="star star--4" />
        <span className="star star--5" />
        <span className="star star--6" />
      </label>
    </div>
  );
}
