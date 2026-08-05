import { AppLayout } from '../components/app/AppLayout';
import { Card, Greet, ListItems, StatList, DataTable } from '../components/widgets';
import type { Bar, ListItem, Stat, TableRow } from '../types';

const STATS: Stat[] = [
  { k: 'Students enrolled', v: '4,318', d: '+6.2% vs last year', accent: true },
  { k: 'Departments', v: '7', d: 'across 2 faculties' },
  { k: 'Faculty & staff', v: '342', d: '+14 this term' },
  { k: 'Pending approvals', v: '23', d: '8 require registrar' },
];

const BARS: Bar[] = [
  { pct: 72, label: 'CSE' },
  { pct: 55, label: 'ECE' },
  { pct: 48, label: 'Mech' },
  { pct: 38, label: 'Civil' },
  { pct: 30, label: 'MBA' },
  { pct: 26, label: 'Design' },
];

const APPROVALS: ListItem[] = [
  { title: 'Add-on certificate course', sub: 'AI & Law · Dept. of CSE', badge: { tone: 'ghost', label: 'Awaiting' } },
  { title: 'Faculty deputation request', sub: 'Dr. Iyer · 4-day conference', badge: { tone: 'ghost', label: 'Awaiting' } },
  { title: 'Infrastructure grant', sub: '2 new labs · ₹18L', badge: { tone: 'warn', label: 'Needs detail' } },
  { title: 'New scholarship list', sub: '48 students · merit + need', badge: { tone: 'ok', label: 'Pre-approved' } },
];

const DEPARTMENTS: ListItem[] = [
  { title: 'Computer Science', sub: '812 students · 74 staff', time: 'Head: Dr. Nair' },
  { title: 'Electronics & Comms', sub: '640 students · 58 staff', time: 'Head: Dr. Rao' },
  { title: 'Mechanical', sub: '521 students · 49 staff', time: 'Head: Dr. Mehta' },
  { title: 'Management', sub: '388 students · 36 staff', time: 'Head: Dr. Bose' },
];

const STAFF_HEADERS = ['Name', 'Dept', 'Role', 'Status'];

const STAFF_ROWS: TableRow[] = [
  { cells: [{ kind: 'text', value: 'Dr. Meera Nair' }, { kind: 'text', value: 'Computer Science' }, { kind: 'text', value: 'Professor · HOD' }, { kind: 'badge', value: 'Active', tone: 'ok' }] },
  { cells: [{ kind: 'text', value: 'Dr. S. Iyer' }, { kind: 'text', value: 'Computer Science' }, { kind: 'text', value: 'Associate Professor' }, { kind: 'badge', value: 'Active', tone: 'ok' }] },
  { cells: [{ kind: 'text', value: 'Prof. Rajiv K.' }, { kind: 'text', value: 'Computer Science' }, { kind: 'text', value: 'Assistant Professor' }, { kind: 'badge', value: 'Active', tone: 'ok' }] },
  { cells: [{ kind: 'text', value: 'Ms. Priya T.' }, { kind: 'text', value: 'Admin' }, { kind: 'text', value: 'Exam Cell Officer' }, { kind: 'badge', value: 'On leave', tone: 'warn' }] },
  { cells: [{ kind: 'text', value: 'Mr. Dinesh V.' }, { kind: 'text', value: 'IT' }, { kind: 'text', value: 'Systems Lead' }, { kind: 'badge', value: 'Active', tone: 'ok' }] },
];

const NOTICES: ListItem[] = [
  { title: 'Term IV exam timetable', sub: 'Internal · published to all', badge: { tone: 'ok', label: 'Live' } },
  { title: 'Scholarship application window', sub: 'Students · opens 15 Aug', badge: { tone: 'info', label: 'Scheduled' } },
  { title: 'Holiday closure · 02 Sep', sub: 'Faculty + staff notice', badge: { tone: 'ghost', label: 'Draft' } },
];

const REPORTS: ListItem[] = [
  { title: 'Attendance summary · July', sub: 'All departments · 12 pages', time: 'PDF' },
  { title: 'Result analytics · term IV', sub: 'Pass %, trends by dept', time: 'PDF' },
  { title: 'Library utilisation', sub: 'Borrows, holds, peak hours', time: 'CSV' },
];

export function CollegeAdmin(): JSX.Element {
  return (
    <AppLayout
      roleChip="College administration"
      title="College administration"
      sub="Registrar's desk · Academic Year 2025–26"
      avatar="R"
      avatarLabel="Registrar"
    >
      <main className="content">
        <Greet
          h1="The institution, on one ledger."
          p="Admissions, departments, staff and approvals — reconciled across every campus system in real time."
          eyebrow="Demo dataset · AY 2025–26"
        />

        <StatList stats={STATS} />

        <section className="card">
          <div className="card-h">
            <h2>Admissions · this cycle</h2>
            <span className="badge info">Round 2 open</span>
          </div>
          <div className="card-b">
            <div className="bars">
              {BARS.map((b) => (
                <div className="bar" key={b.label}>
                  <div className="fill" style={{ height: `${b.pct}%` }} />
                  <div className="lbl">{b.label}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, fontSize: 12, color: 'var(--muted)' }}>
              Applications vs. seats filled · percent of intake
            </div>
          </div>
        </section>

        <section className="grid-2">
          <Card title="Approval queue" badge={{ tone: 'warn', label: '23 pending' }}>
            <ListItems items={APPROVALS} />
          </Card>

          <Card title="Departments" actions={<button className="btn sm" type="button">+ Add</button>}>
            <ListItems items={DEPARTMENTS} />
          </Card>
        </section>

        <section className="card">
          <div className="card-h">
            <h2>Faculty & staff</h2>
            <button className="btn sm primary" type="button">Invite member</button>
          </div>
          <div className="card-b">
            <DataTable headers={STAFF_HEADERS} rows={STAFF_ROWS} />
          </div>
        </section>

        <section className="grid-2">
          <Card title="Notices" actions={<button className="btn sm" type="button">+ Draft</button>}>
            <ListItems items={NOTICES} />
          </Card>

          <Card title="Institution reports" badge={{ tone: 'info', label: 'Auto-generated' }}>
            <ListItems items={REPORTS} />
          </Card>
        </section>
      </main>
    </AppLayout>
  );
}