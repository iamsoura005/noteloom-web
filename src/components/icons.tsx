import type { ReactElement, SVGProps } from 'react';

import type { IconName } from '../types';

type IconNode = (props: SVGProps<SVGSVGElement>) => ReactElement;

/* Path data transcribed verbatim from the source pages' inline SVGs. */
const PATHS: Record<IconName, IconNode> = {
  home: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M3 10.5 12 4l9 6.5" />
      <path d="M5 9v11h14V9" />
    </svg>
  ),
  tutor: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M12 3a5 5 0 0 0-5 5c0 3-1 4-2 6h14c-1-2-2-3-2-6a5 5 0 0 0-5-5z" />
      <path d="M9.5 19a2.5 2.5 0 0 0 5 0" />
    </svg>
  ),
  book: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  school: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M2 20h20" />
      <path d="M4 20V9l8-5 8 5v11" />
    </svg>
  ),
  exam: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M8 3h8M9 3a3 3 0 0 0-3 3v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6a3 3 0 0 0-3-3" />
    </svg>
  ),
  cog: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </svg>
  ),
  grid: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6v6H9z" />
    </svg>
  ),
  signout: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  ),
  menu: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  search: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  ),
  send: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="m5 12 14-7-5 14-2.5-6.5L5 12z" />
    </svg>
  ),
  user: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  ),
  bell: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M3 19a2 2 0 0 0 2 2h1" />
    </svg>
  ),
  calendar: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  ),
  checkCircle: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.2 2.2 4.8-5" />
    </svg>
  ),
  dashboard: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="5" rx="1.5" />
      <rect x="13" y="10" width="8" height="11" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
    </svg>
  ),
  sparkle: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M12 3l1.8 4.6L18.4 9l-4.6 1.8L12 15.4l-1.8-4.6L5.6 9l4.6-1.4z" />
      <path d="M18 15l.9 2.3L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.7z" />
    </svg>
  ),
  check: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M4 12l5 5L20 7" />
    </svg>
  ),
  play: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  ),
  lock: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      <rect x="6" y="11" width="12" height="9" rx="2" />
      <circle cx="12" cy="15.5" r="1" />
    </svg>
  ),
  portal: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1" />
      <path d="M3 19a2 2 0 0 0 2 2h1" />
    </svg>
  ),
  teach: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M2 20h20" />
      <path d="M4 20V9l8-5 8 5v11" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
  cogFull: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
    </svg>
  ),
};

export interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
}

/** Inline icon; stroke/fill defaults so page CSS rules keep control. */
export function Icon({ name, stroke = 'currentColor', fill = 'none', ...rest }: IconProps): ReactElement {
  const Node = PATHS[name];
  return Node({ stroke, fill, 'aria-hidden': true, ...rest });
}
