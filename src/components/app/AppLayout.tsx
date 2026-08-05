import type { ReactNode } from 'react';

import { AppShell } from './AppShell';
import { ThemeToggle } from './ThemeToggle';
import { LoaderScreen } from '../loaders/LoaderScreen';
import { useTheme } from '../../hooks/useTheme';
import { useBootLoader } from '../../hooks/useBootLoader';
import { useGsapEntrance } from '../../hooks/useGsapEntrance';
import { PRIMARY_NAV, CAMPUS_NAV_DEFAULT } from '../../data/nav';
import type { NavItem } from '../../types';

interface AppLayoutProps {
  roleChip: string;
  title: string;
  sub: string;
  avatar: string;
  avatarLabel: string;
  searchPlaceholder?: string;
  /** override the campus-apps labels per page (e.g. "My courses") */
  campusNav?: NavItem[];
  children: ReactNode;
}

/**
 * Standard dashboard frame used by every app page: boot loader, theme
 * toggle in the topbar, sidebar nav, and the page content below a greet.
 * GSAP entrance mirrors each source page's shared init script.
 */
export function AppLayout({
  roleChip, title, sub, avatar, avatarLabel, searchPlaceholder,
  campusNav = CAMPUS_NAV_DEFAULT, children,
}: AppLayoutProps): JSX.Element {
  const [theme, setTheme] = useTheme();
  const booted = useBootLoader(3000);
  useGsapEntrance({
    heroTargets: 'h1, p, .row, .eyebrow',
    revealTargets: '.card-h h2, .stats .stat, .list-item, .service, .book, .subway .step, .approval-row',
    delaySec: 3,
  });

  return (
    <>
      <LoaderScreen hidden={booted} />
      <AppShell
        roleChip={roleChip}
        title={title}
        sub={sub}
        avatar={avatar}
        avatarLabel={avatarLabel}
        searchPlaceholder={searchPlaceholder}
        nav={PRIMARY_NAV}
        campusNav={campusNav}
        themeSlot={<ThemeToggle theme={theme} onToggle={setTheme} />}
      >
        {children}
      </AppShell>
    </>
  );
}