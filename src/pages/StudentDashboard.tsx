import { useState } from 'react';
import { Link } from 'react-router-dom';

import { AppLayout } from '../components/app/AppLayout';
import { Card, Greet, ListItems, StatList } from '../components/widgets';
import { Icon } from '../components/icons';
import type { ListItem, Stat } from '../types';

const STATS: Stat[] = [
  { k: 'Attendance · this term', v: '86%', d: '128 / 149 lectures', accent: true },
  { k: 'CGPA', v: '8.4', d: '3 semesters · rising' },
  { k: 'Assignments open', v: '3', d: '2 due this week' },
  { k: 'Library · due today', v: '1', d: 'Return by 5 PM' },
];

const SCHEDULE: ListItem[] = [
  { icon: 'book', title: 'Data Structures', sub: 'Block C · Dr. Meera Nair', time: '09:00' },
  { icon: 'portal', title: 'DBMS Lab', sub: 'Lab 3 · Prof. Rajiv K.', time: '11:00' },
  { icon: 'exam', title: 'Discrete Maths', sub: 'Block A · Dr. S. Iyer', time: '14:00' },
  { icon: 'tutor', title: 'AI Study session', sub: 'Suggested by AI tutor', time: '18:00' },
];

const EXAMS: ListItem[] = [
  { icon: 'exam', title: 'Mid-term · Data Structures', sub: 'Hall ticket issued', time: 'Fri · 09:00' },
  { icon: 'exam', title: 'Quiz · DBMS', sub: 'Scheduled', time: 'Mon · 10:00' },
  { icon: 'exam', title: 'Lab viva · DBMS', sub: 'Internal', time: 'Thu · 14:00' },
];

const ASSIGNMENTS: ListItem[] = [
  { title: 'Binary tree assignment', sub: 'Data Structures · Due Thu', badge: { tone: 'warn', label: 'Due' } },
  { title: 'ER model worksheet', sub: 'DBMS · Due Mon', badge: { tone: 'warn', label: 'Due' } },
  { title: 'Set theory problem set', sub: 'Discrete Maths · Done', badge: { tone: 'ok', label: 'Graded · 9/10' } },
  { title: 'Lab report · SQL', sub: 'DBMS · Submitted', badge: { tone: 'info', label: 'Pending review' } },
];

export function StudentDashboard(): JSX.Element {
  const [tab, setTab] = useState('all');

  return (
    <AppLayout
      roleChip="Student portal"
      title="Good morning, Ananya"
      sub="Term IV · B.Tech CSE · Roll 2023CS1104"
      avatar="A"
      avatarLabel="Ananya S."
      searchPlaceholder="Search courses, exams…"
    >
      <main className="content">
        <Greet
          h1="Every thread of your term, in one place."
          p="Attendance, results, schedule and assignments update in real time. Your AI tutor is one question away."
          eyebrow="Demo dataset · term IV"
        />

        <StatList stats={STATS} />

        <section className="grid-2">
          <Card
            title="Today"
            actions={<a className="link" href="#today">Full timetable</a>}
          >
            <ListItems items={SCHEDULE} />
          </Card>

          <Card title="Upcoming exams" badge={{ tone: 'warn', label: '2 this month' }}>
            <ListItems items={EXAMS} />
          </Card>
        </section>

        <section className="grid-2" style={{ gridTemplateColumns: '1fr 1.25fr' }}>
          <Card title="Attendance" badge={{ tone: 'ok', label: 'On track' }}>
            <svg className="ring" viewBox="0 0 120 120" role="img" aria-label="86 percent attendance">
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--hair)" strokeWidth="10" />
              <circle
                cx="60" cy="60" r="52" fill="none" stroke="var(--accent)" strokeWidth="10"
                strokeLinecap="round" strokeDasharray="86 100" pathLength={100}
                transform="rotate(-90 60 60)"
              />
              <text x="60" y="66" textAnchor="middle" fill="var(--fg)" fontSize="20" fontWeight="500">86%</text>
            </svg>
            <div style={{ marginTop: 14, fontSize: 13, color: 'var(--muted)' }}>
              CSE · 7 courses · need ≥ 75% to sit term exams
            </div>
          </Card>

          <div className="card">
            <div className="card-h">
              <h2>Assignments</h2>
              <div className="tabs" role="tablist">
                {['all', 'due', 'done'].map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={tab === id ? 'is-active' : undefined}
                    onClick={() => setTab(id)}
                  >
                    {id === 'all' ? 'All' : id === 'due' ? 'Due' : 'Submitted'}
                  </button>
                ))}
              </div>
            </div>
            <div className="card-b">
              <ListItems items={ASSIGNMENTS} />
            </div>
          </div>
        </section>

        <section className="ask">
          <span className="ic"><Icon name="tutor" /></span>
          <div className="copy">
            <h3>Stuck on a topic? Your AI tutor is awake.</h3>
            <p>Ask about any course — it works from your notes, textbooks and previous papers.</p>
          </div>
          <Link className="btn primary" to="/ai-tutor">
            Open AI tutor <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
    </AppLayout>
  );
}