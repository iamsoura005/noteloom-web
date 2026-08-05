import { useEffect, useRef, useState } from 'react';

import { AppLayout } from '../components/app/AppLayout';
import { Icon } from '../components/icons';
import { Greet } from '../components/widgets';
import type { ChatMessage } from '../types';

const PILLS = [
  'Explain B-tree vs AVL',
  'Quiz me on normalisation',
  'Break down this past paper',
  'Make a study plan',
];

const INITIAL: ChatMessage = {
  role: 'ai',
  text: 'Good morning, Ananya. I have everything from Data Structures, DBMS and Discrete Maths. Want me to walk through your binary-tree assignment, or quiz you before Friday\u2019s mid-term?',
  src: 'grounded on your notes',
};

export function AiTutor(): JSX.Element {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLSpanElement | null>(null);
  const replyTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, busy]);

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);

  const push = (m: ChatMessage): void => {
    setMessages((prev) => [...prev, m]);
  };

  const reply = (question: string): void => {
    setBusy(true);
    window.clearTimeout(replyTimer.current);
    replyTimer.current = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: `Good question. Based on your class notes from Dr. Nair and the mid-term syllabus, the short version is: ${question} — we covered the mechanism in lecture 12, and the textbook expands on the edge cases. Want me to go deeper with a worked example from last year\u2019s paper?`,
          src: 'cited · "Cormen \u00a713", "Silberschatz \u00a77", lecture 12',
        },
      ]);
      setBusy(false);
    }, 700);
  };

  const send = (text: string): void => {
    const v = text.trim();
    if (!v || busy) return;
    push({ role: 'user', text: v });
    setDraft('');
    reply(v);
  };

  return (
    <AppLayout
      roleChip="Student portal"
      title="AI tutor"
      sub="Answers grounded in your courses"
      avatar="A"
      avatarLabel="Ananya"
    >
      <main className="content">
        <Greet
          h1="What would you like to learn?"
          p="Ask anything about your courses. I answer from your notes, the library, and past papers — and show you where every answer comes from."
        />

        <div className="chat">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              <span className={`ic ${m.role === 'ai' ? 'ai' : 'me'}`}>
                <Icon name={m.role === 'ai' ? 'tutor' : 'user'} />
              </span>
              <div className="bub">
                {m.role === 'ai' && m.src ? (
                  <div className="meta">
                    <span className="src"><b>AI tutor</b> · {m.src}</span>
                  </div>
                ) : null}
                <div>{m.text}</div>
              </div>
            </div>
          ))}
          {busy ? (
            <div className="msg ai">
              <span className="ic ai"><Icon name="tutor" /></span>
              <div className="bub">…</div>
            </div>
          ) : null}
          <span ref={endRef} />
        </div>

        <div className="pills">
          {PILLS.map((p) => (
            <button
              key={p}
              type="button"
              className="pill"
              onClick={() => {
                if (busy) return;
                push({ role: 'user', text: p });
                reply(p);
              }}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="composer">
          <div className="row">
            <textarea
              id="q"
              rows={1}
              placeholder="Ask about a course, a problem, or an exam…"
              aria-label="Ask the AI tutor"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  send(draft);
                }
              }}
            />
            <button
              className="send"
              aria-label="Send message"
              onClick={() => send(draft)}
            >
              <Icon name="send" />
            </button>
          </div>
          <div className="hint">Sources shown with every answer · never shares your data</div>
        </div>
      </main>
    </AppLayout>
  );
}