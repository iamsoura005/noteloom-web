import { AppLayout } from '../components/app/AppLayout';
import { Card, Greet, ListItems, StatList, DataTable } from '../components/widgets';
import type { ListItem, Service, Stat, TableRow } from '../types';

const STATS: Stat[] = [
  { k: 'Services', v: '14', d: '1 degraded · 0 down', accent: true },
  { k: 'Devices fleet', v: '1,204', d: '96% healthy' },
  { k: 'Open tickets', v: '17', d: '3 high priority', bad: true },
  { k: 'Access grants', v: '38', d: '9 pending review' },
];

const SERVICES: Service[] = [
  { tone: 'ok', title: 'Portal · students', sub: 'Login, timetable, results', right: '98ms · 12.4k rpm' },
  { tone: 'ok', title: 'Faculty workspace', sub: 'Grading, attendance', right: '84ms · 3.1k rpm' },
  { tone: 'ok', title: 'Library catalogue', sub: 'Search, issues, holds', right: '110ms · 8.7k rpm' },
  { tone: 'warn', title: 'Exam seal service', sub: 'Print & seal workflow', right: 'Degraded · retry 1.2k' },
  { tone: 'ok', title: 'AI tutor', sub: 'RAG over library & notes', right: '320ms · 1.4k rpm' },
];

const TICKETS: ListItem[] = [
  { title: 'Exam seal service degraded', sub: 'P0 · affects paper dispatch', badge: { tone: 'bad', label: 'High' } },
  { title: 'Lab 3 projector offline', sub: 'P2 · media services', badge: { tone: 'warn', label: 'Med' } },
  { title: 'Biometric sync drift', sub: 'P2 · attendance backend', badge: { tone: 'warn', label: 'Med' } },
  { title: 'SSO certificate renewal', sub: 'P3 · due in 12 days', badge: { tone: 'info', label: 'Low' } },
];

const TENANTS: ListItem[] = [
  { title: "St. Xavier's Institute", sub: '4,318 users · Standard plan', badge: { tone: 'ok', label: 'Active' } },
  { title: 'Nalanda Polytechnic', sub: '1,206 users · Trial (6 days left)', badge: { tone: 'warn', label: 'Trial' } },
  { title: 'Aurora Business School', sub: 'Onboarding · invite sent', badge: { tone: 'info', label: 'Pending' } },
];

const SUBSCRIPTIONS: ListItem[] = [
  { title: 'Standard · ₹ per seat/mo', sub: 'Next invoice 01 Sep', time: '12,000 seats' },
  { title: 'AI tutor add-on', sub: 'Usage-based · 2.4k sessions', time: '₹48.2k' },
  { title: 'SMS / email gateway', sub: 'Notices & alerts', time: 'Active' },
];

const TOGGLES: ListItem[] = [
  { title: 'AI tutor (RAG)', sub: "St. Xavier's · rollout complete", badge: { tone: 'ok', label: 'On' } },
  { title: 'Biometric attendance', sub: "St. Xavier's · pilot in Lab 3", badge: { tone: 'ok', label: 'On' } },
  { title: 'OCR note import', sub: 'Global · staged rollout', badge: { tone: 'ghost', label: 'Off' } },
  { title: 'Exam seal service', sub: "St. Xavier's · degraded", badge: { tone: 'warn', label: 'Watch' } },
];

const CONFIG: ListItem[] = [
  { title: 'SSO / OIDC', sub: 'IdP: Entra ID · cert renews 17 Aug', badge: { tone: 'ok', label: 'Healthy' } },
  { title: 'Data residency', sub: 'Region: in · backups nightly', time: '3 copies' },
  { title: 'Retention policy', sub: 'Exam audit logs · 7 years', badge: { tone: 'ok', label: 'Enforced' } },
  { title: 'Webhooks', sub: 'Attendance + results → ERP', badge: { tone: 'ok', label: 'Live' } },
];

const FLEET_HEADERS = ['Device', 'Location', 'Status', 'Last seen'];

const FLEET_ROWS: TableRow[] = [
  { cells: [{ kind: 'text', value: 'Lab-3 Proj-01' }, { kind: 'text', value: 'Block A · Lab 3' }, { kind: 'badge', value: 'Offline', tone: 'bad' }, { kind: 'num', value: '2h ago' }] },
  { cells: [{ kind: 'text', value: 'Gate-02 Reader' }, { kind: 'text', value: 'Main block' }, { kind: 'badge', value: 'Online', tone: 'ok' }, { kind: 'num', value: 'now' }] },
  { cells: [{ kind: 'text', value: 'Library Kiosk-04' }, { kind: 'text', value: 'Library' }, { kind: 'badge', value: 'Online', tone: 'ok' }, { kind: 'num', value: 'now' }] },
  { cells: [{ kind: 'text', value: 'Exam Printer-02' }, { kind: 'text', value: 'CoE office' }, { kind: 'badge', value: 'Degraded', tone: 'warn' }, { kind: 'num', value: '8m ago' }] },
];

export function ItAdmin(): JSX.Element {
  return (
    <AppLayout
      roleChip="IT administration"
      title="IT operations"
      sub="Systems desk · uptime last 30 days: 99.7%"
      avatar="D"
      avatarLabel="IT lead"
    >
      <main className="content">
        <Greet
          h1="Every service, one quiet view."
          p="Monitor campus services, the device fleet and access controls without leaving the console."
          eyebrow="Demo dataset · live"
        />

        <StatList stats={STATS} />

        <section className="grid-2">
          <Card title="Service health" badge={{ tone: 'ok', label: 'All systems tracked' }}>
            {SERVICES.map((s) => (
              <div className="service" key={s.title}>
                <span className={`dot ${s.tone}`} />
                <div>
                  <div className="tt">{s.title}</div>
                  <div className="st">{s.sub}</div>
                </div>
                <span className="right">{s.right}</span>
              </div>
            ))}
          </Card>

          <Card title="Tickets" badge={{ tone: 'warn', label: '17 open' }}>
            <ListItems items={TICKETS} />
          </Card>
        </section>

        <section className="grid-2">
          <Card title="Tenants" actions={<button className="btn sm primary" type="button">+ Onboard</button>}>
            <ListItems items={TENANTS} />
          </Card>

          <Card title="Subscriptions" badge={{ tone: 'info', label: 'Billing' }}>
            <ListItems items={SUBSCRIPTIONS} />
          </Card>
        </section>

        <section className="grid-2">
          <Card title="Feature toggles" badge={{ tone: 'info', label: 'Per tenant' }}>
            <ListItems items={TOGGLES} />
          </Card>

          <Card title="Configuration" badge={{ tone: 'info', label: 'System' }}>
            <ListItems items={CONFIG} />
          </Card>
        </section>

        <section className="card">
          <div className="card-h">
            <h2>Device fleet</h2>
            <button className="btn sm primary" type="button">+ Register device</button>
          </div>
          <div className="card-b">
            <DataTable headers={FLEET_HEADERS} rows={FLEET_ROWS} />
          </div>
        </section>
      </main>
    </AppLayout>
  );
}