import { useRef } from 'react';

import gsap from 'gsap';

import type { ThemeMode } from '../../types';

interface ThemeSliderProps {
  theme: ThemeMode;
  onToggle: (next: ThemeMode) => void;
}

/** Landing-site theme switch: `.switch` + `.slider` (moon → sun), with the
 *  same GSAP pulse on change as the source page. */
export function ThemeSlider({ theme, onToggle }: ThemeSliderProps): JSX.Element {
  const sliderRef = useRef<HTMLSpanElement | null>(null);
  const checked = theme === 'light';

  const handleChange = (): void => {
    onToggle(checked ? 'dark' : 'light');
    if (sliderRef.current) {
      gsap.fromTo(
        sliderRef.current,
        { scale: 1 },
        {
          scale: 1.02, duration: 0.25, ease: 'power1.out',
          onComplete: () => gsap.set(sliderRef.current, { scale: 1 }),
        },
      );
    }
  };

  return (
    <label className="switch">
      <input type="checkbox" checked={checked} onChange={handleChange} />
      <span className="slider" ref={sliderRef} />
    </label>
  );
}