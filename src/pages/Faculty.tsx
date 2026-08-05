import { useState } from 'react';

import { AppLayout } from '../components/app/AppLayout';
import { Card, Greet, ListItems, StatList } from '../components/widgets';
import { DataTable } from '../components/widgets';
import type { ListItem, Stat, TableRow } from '../types';

const STATS: Stat[] = [
  { k: 'Courses · this term', v: '3', d: '150 students enrolled', accent: true },
  { k: 'Pending grading', v: '27', d: '2 assignments open' },
  { k: 'Classes logged', v: '41', d: 'attendance up to date' },
  { k: 'Exam duties', v: '2', d: 'hall + paper setting' },
];

const COURSES: ListItem[] = [
  { icon: 'school', title: 'Data Structures · II', sub: '68 students · Mon/Thu', time: '12 to grade' },
  { icon: 'book', title: 'DBMS · Lab', sub: '44 students · Wed', time: '15 to grade' },
  { icon: 'tutor', title: 'Operating Systems · II', sub: '52 students · Tue/Fri', badge: { tone: 'ok', label: 'Graded' } },
];

const GRADING: ListItem[] = [
  { title: 'Binary tree assignment', sub: '68 submitted · 12 pending', pct: 82 },
  { title: 'SQL lab report', sub: '44 submitted · 15 pending', pct: 66 },
  { title: 'Stack & queue problems', sub: '38 submitted · all graded', pct: 100 },
];

const AI_FEEDBACK: ListItem[] = [
  { title: 'Row-level comments for Q.3', sub: 'Generated from rubric · review all 8 before send', badge: { tone: 'ghost', label: 'Draft' } },
  { title: 'Common errors summary', sub: '3 patterns found across 68 submissions', badge: { tone: 'ok', label: 'Ready' } },
];

const ATTENDANCE: ListItem[] = [
  { title: 'Present', sub: '68 students enrolled · 64 in class', badge: { tone: 'ok', label: '64' } },
  { title: 'Absent · unflagged', sub: 'Tap rows to mark before sealing', badge: { tone: 'warn', label: '4' } },
  { title: 'Auto-marked by biometric scan', sub: 'Gate + classroom sensors', badge: { tone: 'ghost', label: '58 auto' } },
];

const UPLOADS: ListItem[] = [
  { title: 'Lecture 12 — slides & notes', sub: 'Data Structures · published', badge: { tone: 'ok', label: 'Live' } },
  { title: 'Mid-term question paper draft', sub: 'Awaiting your final approval', badge: { tone: 'warn', label: 'Draft' } },
  { title: 'Lab exercise 6 · PDF', sub: 'DBMS · uploaded Wed', badge: { tone: 'ok', label: 'Live' } },
];

const ROSTER_HEADERS = ['Student', 'Roll', 'Attendance', 'Assignment avg', 'Status'];

const ROSTER_ROWS: TableRow[] = [
  { cells: [{ kind: 'text', value: 'Ananya Sharma' }, { kind: 'num', value: '2023CS1104' }, { kind: 'num', value: '86%' }, { kind: 'num', value: '9.1' }, { kind: 'badge', value: 'On track', tone: 'ok' }] },
  { cells: [{ kind: 'text', value: 'Ravi Menon' }, { kind: 'num', value: '2023CS1109' }, { kind: 'num', value: '74%' }, { kind: 'num', value: '7.4' }, { kind: 'badge', value: 'Low attendance', tone: 'warn' }] },
  { cells: [{ kind: 'text', value: 'Divya Kumar' }, { kind: 'num', value: '2023CS1112' }, { kind: 'num', value: '91%' }, { kind: 'num', value: '8.8' }, { kind: 'badge', value: 'On track', tone: 'ok' }] },
  { cells: [{ kind: 'text', value: 'Karthik Rao' }, { kind: 'num', value: '2023CS1120' }, { kind: 'num', value: '68%' }, { kind: 'num', value: '6.9' }, { kind: 'badge', value: 'At risk', tone: 'bad' }] },
  { cells: [{ kind: 'text', value: 'Meera Jain' }, { kind: 'num', value: '2023CS1123' }, { kind: 'num', value: '88%' }, { kind: 'num', value: '9.4' }, { kind: 'badge', value: 'On track', tone: 'ok' }] },
];

const CAMPUS_NAV = [
  { label: 'My courses', to: '/faculty', icon: 'school' as const },
  { label: 'Examinations', to: '/coe', icon: 'exam' as const },
  { label: 'College admin', to: '/admin', icon: 'cog' as const },
  { label: 'IT admin', to: '/it-admin', icon: 'grid' as const },
];

export function Faculty(): JSX.Element {
  const [tab, setTab] = useState('Grades');

  return (
    <AppLayout
      roleChip="Faculty workspace"
      title="Your desk, Dr. Nair"
      sub="Dept. of Computer Science · 3 courses this term"
      avatar="N"
      avatarLabel="Dr. Nair"
      campusNav={CAMPUS_NAV}
    >
      <main className="content">
        <Greet
          h1="Teach, grade, and advise — from one desk."
          p="Publish material, mark submissions, and run the exam pipeline without leaving your course workspace."
          eyebrow="Demo dataset · term IV"
        />

        <StatList stats={STATS} />

        <section className="grid-2">
          <Card title="My courses" actions={<button className="btn sm" type="button">+ New course</button>}>
            <ListItems items={COURSES} />
          </Card>

          <div className="card">
            <div className="card-h">
              <h2>Grading queue</h2>
              <a className="link" href="#queue" style={{ color: 'var(--accent)', fontSize: 12.5 }}>Open grader</a>
            </div>
            <div className="card-b">
              <ListItems items={GRADING} />
            </div>
          </div>

          <Card title="AI-assisted feedback" badge={{ tone: 'info', label: 'Draft ready' }}>
            <ListItems items={AI_FEEDBACK} />
          </Card>
        </section>

        <section className="grid-2">
          <Card title="Mark attendance · today" badge={{ tone: 'info', label: '09:00 · Data Structures' }}>
            <ListItems items={ATTENDANCE} />
            <button className="btn primary" type="button" style={{ width: '100%', marginTop: 14 }}>
              Seal attendance for the hour
            </button>
          </Card>

          <Card title="Uploads" badge={{ tone: 'info', label: 'Content · Q-papers' }}>
            <ListItems items={UPLOADS} />
            <button className="btn" type="button" style={{ width: '100%', marginTop: 14 }}>
              + Upload new material
            </button>
          </Card>
        </section>

        <section className="card">
          <div className="card-h">
            <h2>Data Structures · II — roster</h2>
            <div className="tabs" style={{ display: 'flex', gap: 6 }}>
              {['Grades', 'Attendance', 'Notes'].map((t) => (
                <button key={t} type="button" className={tab === t ? 'is-active' : undefined} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="card-b">
            <DataTable headers={ROSTER_HEADERS} rows={ROSTER_ROWS} />
          </div>
        </section>
      </main>
    </AppLayout>
  );
}