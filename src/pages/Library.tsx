import { AppLayout } from '../components/app/AppLayout';
import { Card, Greet, ListItems, StatList } from '../components/widgets';
import type { ListItem, Stat } from '../types';

const STATS: Stat[] = [
  { k: 'Titles on loan', v: '4', d: '1 due today', accent: true },
  { k: 'Holds ready', v: '1', d: 'pick up by Fri' },
  { k: 'E-resources', v: '26', d: 'journals + databases' },
  { k: 'Course lists', v: '3', d: 'synced to classes' },
];

const LOANS: ListItem[] = [
  { title: 'Introduction to Algorithms · Cormen', sub: 'Due today 5 PM · Renewal available', badge: { tone: 'warn', label: 'Due today' } },
  { title: 'Database System Concepts · Silberschatz', sub: 'Due 21 Aug', badge: { tone: 'ok', label: 'On time' } },
  { title: 'The Craft of Research · Booth', sub: 'Due 27 Aug', badge: { tone: 'ok', label: 'On time' } },
  { title: 'Machine Learning Yearning · Ng', sub: 'Due 02 Sep', badge: { tone: 'ok', label: 'On time' } },
];

const RECOMMENDED: ListItem[] = [
  { title: 'Design Patterns · Gamma et al.', sub: 'Data Structures II · syllabus', action: { label: 'Hold' } },
  { title: 'Operating System Concepts · Silberschatz', sub: 'Operating Systems II · syllabus', action: { label: 'Hold' } },
  { title: 'SQL Performance Explained · Winand', sub: 'DBMS Lab · optional', action: { label: 'Hold' } },
];

const APPROVALS: ListItem[] = [
  { title: 'Hold → issue · Thinking, Fast and Slow', sub: 'Ananya S. · returned copy queued', action: { label: 'Approve', primary: true } },
  { title: 'New resource request', sub: 'Prof. Nair · \u201cDesigning Data-Intensive Apps\u201d', badge: { tone: 'ghost', label: 'Review' } },
  { title: 'Inter-library loan', sub: 'Ravi M. · journal article from partner', badge: { tone: 'ghost', label: 'Review' } },
  { title: 'Overdue waiver request', sub: 'Divya K. · 2-day late, medical note', action: { label: 'Grant waiver' } },
  { title: 'E-resource access · 12 students', sub: 'Research portal bundle', action: { label: 'Approve all' } },
];

interface Book {
  title: string;
  author: string;
  cover: string[];
  color: string;
  badge: { tone: 'ok' | 'warn'; label: string };
  action: string;
}

const BOOKS: Book[] = [
  {
    title: 'Gödel, Escher, Bach', author: 'Douglas Hofstadter',
    cover: ['Gödel,', 'Escher,', 'Bach'], color: '#1e3f57',
    badge: { tone: 'ok', label: 'Available' }, action: 'Reserve',
  },
  {
    title: 'The Pragmatic Programmer', author: 'Hunt & Thomas',
    cover: ['The', 'Pragmatic', 'Programmer'], color: '#3c517d',
    badge: { tone: 'ok', label: 'Available' }, action: 'Reserve',
  },
  {
    title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman',
    cover: ['Thinking,', 'Fast', 'and Slow'], color: '#6bb2cd',
    badge: { tone: 'warn', label: 'On loan' }, action: 'Hold',
  },
  {
    title: 'Clean Code', author: 'Robert C. Martin',
    cover: ['Clean', 'Code'], color: '#d9a54a',
    badge: { tone: 'ok', label: 'Available' }, action: 'Reserve',
  },
];

export function Library(): JSX.Element {
  return (
    <AppLayout
      roleChip="Library"
      title="Library"
      sub="Central catalogue · 128,000 titles"
      avatar="A"
      avatarLabel="Ananya"
      searchPlaceholder="Search the catalogue…"
    >
      <main className="content">
        <Greet
          h1="Find it, hold it, return it on time."
          p="Browse the catalogue, check your loans, and pick up titles your courses recommend."
          eyebrow="Demo dataset · central catalogue"
        />

        <StatList stats={STATS} />

        <section className="grid-2">
          <Card title="On loan" badge={{ tone: 'warn', label: '1 due today' }}>
            <ListItems items={LOANS} />
          </Card>

          <Card title="Recommended for you" badge={{ tone: 'info', label: 'From courses' }}>
            <ListItems items={RECOMMENDED} />
          </Card>
        </section>

        <section className="card">
          <div className="card-h">
            <h2>Approvals · librarian desk</h2>
            <span className="badge warn">5 pending</span>
          </div>
          <div className="card-b">
            <ListItems items={APPROVALS} />
          </div>
        </section>

        <section className="card">
          <div className="card-h">
            <h2>Catalogue</h2>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn sm" type="button">Fiction</button>
              <button className="btn sm" type="button">Non-fiction</button>
              <button className="btn sm" type="button">Journals</button>
            </div>
          </div>
          <div className="card-b">
            <div className="book-grid">
              {BOOKS.map((b) => (
                <div className="book" key={b.title}>
                  <div
                    className="cover"
                    style={{ background: `color-mix(in oklch, ${b.color} 60%, var(--surface))` }}
                  >
                    {b.cover.map((l) => <span key={l}>{l}<br /></span>)}
                  </div>
                  <div className="t">{b.title}</div>
                  <div className="a">{b.author}</div>
                  <div className="row">
                    <span className={`badge ${b.badge.tone}`}>{b.badge.label}</span>
                    <button className="btn sm" type="button">{b.action}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </AppLayout>
  );
}