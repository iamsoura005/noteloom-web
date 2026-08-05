import type { NavItem } from '../types';

/** Primary navigation (Overview · AI tutor · Library) — identical markup
 *  on every app page. */
export const PRIMARY_NAV: NavItem[] = [
  { label: 'Overview', to: '/student', icon: 'home' },
  { label: 'AI tutor', to: '/ai-tutor', icon: 'tutor' },
  { label: 'Library', to: '/library', icon: 'book' },
];

/** Campus apps. Label defaults match the source; each page may override. */
export const CAMPUS_NAV_DEFAULT: NavItem[] = [
  { label: 'Faculty workspace', to: '/faculty', icon: 'school' },
  { label: 'Examinations', to: '/coe', icon: 'exam' },
  { label: 'College admin', to: '/admin', icon: 'cog' },
  { label: 'IT admin', to: '/it-admin', icon: 'grid' },
];