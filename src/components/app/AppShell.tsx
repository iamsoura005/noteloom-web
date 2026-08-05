import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { Icon } from '../icons';
import type { NavItem } from '../../types';

interface SidebarProps {
  roleChip: string;
  nav: NavItem[];
  campusNav: NavItem[];
  open: boolean;
  onNavigate: () => void;
}

export function Sidebar({ roleChip, nav, campusNav, open, onNavigate }: SidebarProps): JSX.Element {
  return (
    <aside className={`sidebar${open ? ' open' : ''}`} id="sidebar">
      <Link className="logo" to="/" onClick={onNavigate}>
        NoteLoom<sup>®</sup>
      </Link>
      <div className="role-chip">{roleChip}</div>
      <nav className="nav">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'is-active' : undefined)}
            onClick={onNavigate}
          >
            <Icon name={item.icon} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="nav-group">
        <div className="g">Campus apps</div>
        <nav className="nav">
          {campusNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              onClick={onNavigate}
            >
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="sidebar-foot">
        <Link className="signout" to="/login" onClick={onNavigate}>
          <Icon name="signout" />
          Sign out
        </Link>
      </div>
    </aside>
  );
}

interface TopbarProps {
  title: string;
  sub: string;
  avatar: string;
  avatarLabel: string;
  searchPlaceholder?: string;
  children?: React.ReactNode;
  onMenu: () => void;
}

export function Topbar({
  title, sub, avatar, avatarLabel, searchPlaceholder, children, onMenu,
}: TopbarProps): JSX.Element {
  return (
    <header className="topbar">
      <button className="burger" aria-label="Open menu" onClick={onMenu}>
        <Icon name="menu" />
      </button>
      <div>
        <h1>{title}</h1>
        <div className="sub">{sub}</div>
      </div>
      <div className="grow" />
      {searchPlaceholder ? (
        <div className="search">
          <Icon name="search" />
          <input type="search" placeholder={searchPlaceholder} aria-label="Search" />
        </div>
      ) : null}
      {children}
      <div className="avatar" aria-label={avatarLabel}>{avatar}</div>
    </header>
  );
}

interface AppShellProps {
  roleChip: string;
  title: string;
  sub: string;
  avatar: string;
  avatarLabel: string;
  searchPlaceholder?: string;
  nav: NavItem[];
  campusNav: NavItem[];
  children: React.ReactNode;
  /** theme toggle slot (rendered before the avatar, like the originals) */
  themeSlot?: React.ReactNode;
}

/**
 * Dashboard frame: fixed sidebar + sticky topbar. The sidebar collapses
 * under 980 px; the burger toggles `.open` exactly like the originals.
 */
export function AppShell({
  roleChip, title, sub, avatar, avatarLabel, searchPlaceholder,
  nav, campusNav, children, themeSlot,
}: AppShellProps): JSX.Element {
  const [open, setOpen] = useState(false);

  const close = (): void => setOpen(false);

  return (
    <div className="app">
      <Sidebar roleChip={roleChip} nav={nav} campusNav={campusNav} open={open} onNavigate={close} />
      <div className="main">
        <Topbar
          title={title}
          sub={sub}
          avatar={avatar}
          avatarLabel={avatarLabel}
          searchPlaceholder={searchPlaceholder}
          onMenu={() => setOpen((v) => !v)}
        >
          {themeSlot}
        </Topbar>
        {children}
      </div>
    </div>
  );
}
