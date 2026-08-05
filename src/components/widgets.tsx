import type { ReactNode } from 'react';

import { Icon } from './icons';
import type {
  Badge, Cell, ListItem, Stat, TableRow,
} from '../types';

/* ─── greet (page hero) ───────────────────────────────────────────────── */
interface GreetProps {
  h1: string;
  p: string;
  eyebrow?: string;
}

export function Greet({ h1, p, eyebrow }: GreetProps): JSX.Element {
  return (
    <section className="greet">
      <h1>{h1}</h1>
      <p>{p}</p>
      {eyebrow ? (
        <div className="row">
          <span className="eyebrow">{eyebrow}</span>
        </div>
      ) : null}
    </section>
  );
}

/* ─── stat card ───────────────────────────────────────────────────────── */
export function StatCard({ stat }: { stat: Stat }): JSX.Element {
  const cls = [
    'stat',
    stat.accent ? ' accent' : '',
    stat.bad ? ' bad' : '',
  ].join('').trim();
  const vCls = stat.accent ? 'v accent' : stat.bad ? 'v bad' : 'v';
  return (
    <div className={cls}>
      <div className="k">{stat.k}</div>
      <div className={vCls}>{stat.v}</div>
      <div className="d">{stat.d}</div>
    </div>
  );
}

export function StatList({ stats }: { stats: Stat[] }): JSX.Element {
  return (
    <section className="stats">
      {stats.map((stat) => <StatCard key={stat.k} stat={stat} />)}
    </section>
  );
}

/* ─── badge ────────────────────────────────────────────────────────────── */
export function BadgeChip({ badge }: { badge: Badge }): JSX.Element {
  return <span className={`badge ${badge.tone}`}>{badge.label}</span>;
}

/* ─── list item ───────────────────────────────────────────────────────── */
interface ListItemProps {
  item: ListItem;
}

export function ListItem({ item }: ListItemProps): JSX.Element {
  return (
    <div className="list-item">
      {item.icon ? (
        <span className="ic"><Icon name={item.icon} /></span>
      ) : null}
      <div>
        {item.title ? <div className="tt">{item.title}</div> : null}
        {item.sub ? <div className="st">{item.sub}</div> : null}
        {item.pct !== undefined ? (
          <div className="pbar"><span style={{ width: `${item.pct}%` }} /></div>
        ) : null}
      </div>
      <span className="right">
        {item.action ? (
          <button className={`btn${item.action.primary ? ' primary' : ''}${item.action.sm !== false ? ' sm' : ''}`} type="button">
            {item.action.label}
          </button>
        ) : null}
        {item.badge ? <BadgeChip badge={item.badge} /> : null}
        {item.time ? <span className="time">{item.time}</span> : null}
      </span>
    </div>
  );
}

export function ListItems({ items }: { items: ListItem[] }): JSX.Element {
  return (
    <>
      {items.map((item) => <ListItem key={item.title} item={item} />)}
    </>
  );
}

/* ─── card ────────────────────────────────────────────────────────────── */
interface CardProps {
  title: string;
  badge?: Badge;
  actions?: ReactNode;
  children: ReactNode;
}

export function Card({ title, badge, actions, children }: CardProps): JSX.Element {
  return (
    <div className="card">
      <div className="card-h">
        <h2>{title}</h2>
        {badge ? <BadgeChip badge={badge} /> : actions}
      </div>
      <div className="card-b">{children}</div>
    </div>
  );
}

/* ─── tabs ─────────────────────────────────────────────────────────────── */
export function Tabs({
  tabs, active, onSelect,
}: {
  tabs: string[];
  active: string;
  onSelect: (id: string) => void;
}): JSX.Element {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <button
          key={t}
          type="button"
          className={active === t ? 'is-active' : undefined}
          onClick={() => onSelect(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

/* ─── table ────────────────────────────────────────────────────────────── */
export function DataTable({ headers, rows }: { headers: string[]; rows: TableRow[] }): JSX.Element {
  return (
    <table className="table">
      <thead>
        <tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}>
            {row.cells.map((cell: Cell, ci) => {
              if (cell.kind === 'badge') {
                return (
                  <td key={ci}>
                    <BadgeChip badge={{ tone: cell.tone, label: cell.value }} />
                  </td>
                );
              }
              return (
                <td key={ci} className={cell.kind === 'num' ? 'num' : undefined}>
                  {cell.value}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ─── ring (attendance donut) ─────────────────────────────────────────── */
export function AttendanceRing({ pct, label }: { pct: number; label: string }): JSX.Element {
  return (
    <svg className="ring" viewBox="0 0 120 120" role="img" aria-label={`${pct} percent attendance`}>
      <circle cx="60" cy="60" r="52" fill="none" stroke="var(--hair)" strokeWidth="10" />
      <circle
        cx="60" cy="60" r="52" fill="none" stroke="var(--accent)" strokeWidth="10"
        strokeLinecap="round" strokeDasharray={`${pct} 100`} pathLength={100}
        transform="rotate(-90 60 60)"
      />
      <text x="60" y="66" textAnchor="middle" fill="var(--fg)" fontSize="20" fontWeight="500">
        {label}
      </text>
    </svg>
  );
}