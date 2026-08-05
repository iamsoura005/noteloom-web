/* ─── NoteLoom · shared domain types (zero `any`) ─────────────────────── */

export type ThemeMode = 'dark' | 'light';

export type BadgeTone = 'ok' | 'warn' | 'bad' | 'info' | 'ghost';

export type Role =
  | 'Student'
  | 'Faculty'
  | 'Controller of Examinations'
  | 'College Admin'
  | 'IT System Admin';

export type IconName =
  | 'home'
  | 'tutor'
  | 'book'
  | 'school'
  | 'exam'
  | 'cog'
  | 'grid'
  | 'signout'
  | 'menu'
  | 'search'
  | 'send'
  | 'user'
  | 'bell'
  | 'calendar'
  | 'checkCircle'
  | 'dashboard'
  | 'sparkle'
  | 'check'
  | 'play'
  | 'lock'
  | 'portal'
  | 'teach'
  | 'cogFull';

/* ─── app shell ───────────────────────────────────────────────────────── */
export interface NavItem {
  label: string;
  to: string;
  icon: IconName;
}

export interface NavGroup {
  g: string;
  items: NavItem[];
}

export interface ShellMeta {
  roleChip: string;
  title: string;
  sub: string;
  avatar: string;
  avatarLabel: string;
  searchPlaceholder?: string;
  nav: NavItem[];
  campusNav: NavItem[];
}

/* ─── shared widgets ──────────────────────────────────────────────────── */
export interface Stat {
  k: string;
  v: string;
  d: string;
  accent?: boolean;
  bad?: boolean;
}

export interface Badge {
  tone: BadgeTone;
  label: string;
}

export interface ListItem {
  icon?: IconName;
  title: string;
  sub?: string;
  badge?: Badge;
  /** right-hand mono timestamp (`.time`) */
  time?: string;
  /** progress bar fill percentage (0–100) */
  pct?: number;
  action?: { label: string; primary?: boolean; sm?: boolean };
}

export type Cell =
  | { kind: 'text'; value: string }
  | { kind: 'num'; value: string }
  | { kind: 'badge'; value: string; tone: BadgeTone };

export interface TableRow {
  cells: Cell[];
}

export interface TableSpec {
  headers: string[];
  rows: TableRow[];
}

export interface Tab {
  id: string;
  label: string;
}

export interface Service {
  tone: 'ok' | 'warn' | 'bad';
  title: string;
  sub: string;
  right: string;
}

export interface SubwayStep {
  state: 'done' | 'on' | 'next';
  num: string;
  cap: string;
  det: string;
}

export interface Bar {
  pct: number;
  label: string;
}

/* ─── landing ─────────────────────────────────────────────────────────── */
export interface HeroChip {
  icon: IconName;
  title: string;
  sub: string;
  pos: 'tl' | 'tr' | 'br';
}

export interface Usp {
  icon: IconName;
  title: string;
  desc: string;
}

export interface LandingRole {
  code: string;
  name: string;
  desc: string;
  meta: string[];
}

export interface Module {
  icon: IconName;
  title: string;
  desc: string;
  tags: string[];
}

export interface AiCell {
  num: string;
  title: string;
  desc: string;
}

export interface DemoStat {
  lbl: string;
  val: string;
  delta: string;
  up?: boolean;
}

/* ─── login ───────────────────────────────────────────────────────────── */
export interface LoginRoleRow {
  label: string;
  code: string;
}

export interface RolePickerOption {
  role: Role;
  label: string;
}

/* ─── ai tutor ────────────────────────────────────────────────────────── */
export interface ChatMessage {
  role: 'ai' | 'user';
  text: string;
  src?: string;
}
