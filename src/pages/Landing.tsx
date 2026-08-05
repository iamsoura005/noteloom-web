import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Icon } from '../components/icons';
import { LoaderScreen } from '../components/loaders/LoaderScreen';
import { ThemeSlider } from '../components/app/ThemeSlider';
import { useTheme } from '../hooks/useTheme';
import { useBootLoader } from '../hooks/useBootLoader';
import { useNavGlass } from '../hooks/useNavGlass';
import type { AiCell, HeroChip, LandingRole, Module, Usp, DemoStat } from '../types';

gsap.registerPlugin(ScrollTrigger);

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4';

const USPS: Usp[] = [
  { icon: 'calendar', title: 'AI academic planner', desc: 'Schedule, deadlines & study plans in one place' },
  { icon: 'checkCircle', title: 'Smart attendance', desc: 'Real-time tracking with instant insights' },
  { icon: 'dashboard', title: 'Personalized dashboard', desc: 'Every role sees exactly what it needs' },
];

const CHIPS: HeroChip[] = [
  { icon: 'calendar', title: 'Planner', sub: 'Automated study plans', pos: 'tl' },
  { icon: 'sparkle', title: 'AI Tutor', sub: 'Always on', pos: 'tr' },
  { icon: 'check', title: 'Attendance', sub: '92% this term', pos: 'br' },
];

const DEMO_STATS: DemoStat[] = [
  { lbl: 'CGPA', val: '8.72', delta: '↑ 0.14', up: true },
  { lbl: 'Attendance', val: '92%', delta: '↑ 4%', up: true },
  { lbl: 'Exams', val: '3', delta: 'Next · 12 May' },
];

const ROLES: LandingRole[] = [
  { code: 'STUDENT', name: 'Student', desc: 'Attendance, CGPA, schedule, assignments, and upcoming exams — with an AI assistant that helps you study.', meta: ['Dashboard · AI tutor', 'Library · Leave'] },
  { code: 'FACULTY', name: 'Faculty', desc: 'Classroom modules, content and question-paper uploads, attendance, and an AI workspace for preparing lessons.', meta: ['Classrooms · Content', 'AI workspace'] },
  { code: 'COE', name: 'Controller of Examinations', desc: 'Run the full exam pipeline — eligibility, hall tickets, results, and audit logs — from one automation dashboard.', meta: ['Exam pipeline', 'Results · Audit'] },
  { code: 'ADMIN', name: 'College Admin', desc: 'Academic setup, user management, notices, library approvals, and institution-wide reports.', meta: ['Academic setup', 'Users · Reports'] },
  { code: 'IT ADMIN', name: 'IT System Admin', desc: 'Tenant onboarding, feature toggles, subscription management, and system configuration across institutions.', meta: ['Tenants · Toggles', 'Subscriptions'] },
];

const MODULES: Module[] = [
  { icon: 'lock', title: 'Authentication', desc: 'Multi-role login with JWT, OTP, and SSO — plus remember me, forgot-password, and role-aware redirects.', tags: ['JWT + OTP', 'SSO / OIDC'] },
  { icon: 'portal', title: 'Student Portal', desc: 'Attendance, CGPA, schedule, assignments, and upcoming exams updated in real time across the term.', tags: ['Attendance', 'CGPA', 'Schedule'] },
  { icon: 'teach', title: 'Faculty Portal', desc: 'Classrooms, content and question-paper uploads, attendance marking, and a dedicated AI workspace.', tags: ['Content upload', 'Q-papers', 'Attendance'] },
  { icon: 'exam', title: 'Examinations', desc: 'Eligibility checks, hall tickets, and results flow through an automated, fully auditable exam pipeline.', tags: ['Eligibility', 'Hall tickets', 'Results'] },
  { icon: 'book', title: 'Library', desc: 'A unified catalog with digital resources, search, and approval flows managed by the college.', tags: ['Catalog', 'Resources', 'Approvals'] },
  { icon: 'cogFull', title: 'Administration', desc: 'Tenant onboarding, user management, feature toggles, and configuration for an entire institution.', tags: ['Tenants', 'Users', 'Configuration'] },
];

const AI_CELLS: AiCell[] = [
  { num: '01', title: 'AI Tutor', desc: 'An always-on study partner in the student portal, ready to explain, quiz, and clarify in plain language.' },
  { num: '02', title: 'Document summarization', desc: 'Turn lecture notes, papers, and long readings into concise, scannable summaries.' },
  { num: '03', title: 'Video transcription', desc: 'Recorded lectures and classes become searchable, note-ready text automatically.' },
  { num: '04', title: 'OCR', desc: 'Handwritten and printed material is recognized and made searchable for the whole class.' },
  { num: '05', title: 'Mermaid mind maps', desc: 'Complex concepts are mapped into clear, editable diagrams students can actually study from.' },
  { num: '06', title: 'Hybrid Gemini + Cloudflare', desc: 'Resilient by design — if one inference provider stalls, the other steps in without a pause.' },
];

export function Landing(): JSX.Element {
  const [theme, setTheme] = useTheme();
  const booted = useBootLoader(3000);
  const navRef = useRef<HTMLElement | null>(null);
  useNavGlass(navRef);

  const demoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heroCopy = document.querySelector('.hero-copy');
    if (heroCopy) {
      gsap.from(heroCopy.children, {
        y: 34, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        delay: 3, clearProps: 'transform,opacity',
      });
    }

    const demoFrame = document.querySelector('.demo-frame') as HTMLElement | null;
    if (demoFrame) {
      gsap.from(demoFrame, {
        clipPath: 'inset(8% 8% 8% 8%)', opacity: 0, scale: 0.965, duration: 1,
        ease: 'power3.out', delay: 3.22, clearProps: 'clip-path,transform,opacity',
      });
    }

    const chips = gsap.utils.toArray<HTMLElement>('.hero-chip');
    if (chips.length) {
      gsap.from(chips, {
        opacity: 0, y: 18, duration: 0.6, stagger: 0.16, ease: 'power2.out',
        delay: 3.6, clearProps: 'opacity,transform',
      });
      chips.forEach((chip, i) => {
        gsap.to(chip, {
          y: -12, duration: 3 + i * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut',
          delay: 4.1,
        });
      });
    }

    const heroVisual = document.querySelector('.hero-visual') as HTMLElement | null;
    if (heroVisual) {
      gsap.to(heroVisual, {
        y: -36, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });
    }

    const revealEls = document.querySelectorAll('.section h2, .section h3, .card, .feature, .stat, .benefit, .module, .mod, .role');
    revealEls.forEach((el) => {
      gsap.from(el, {
        y: 24, opacity: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }, clearProps: 'transform,opacity',
      });
    });

    const btns = document.querySelectorAll('.btn, .cta, .btn-xl');
    btns.forEach((btn) => {
      const hi = (): void => {
        gsap.to(btn, { scale: 1.03, duration: 0.18, ease: 'power2.out', transformOrigin: '50% 50%' });
      };
      const lo = (): void => {
        gsap.to(btn, { scale: 1, duration: 0.18, ease: 'power2.out' });
      };
      btn.addEventListener('mouseenter', hi);
      btn.addEventListener('mouseleave', lo);
    });

    gsap.fromTo('body', { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 3, ease: 'power1.out' });

    return () => {
      gsap.killTweensOf('.hero-copy, .demo-frame, .hero-chip, .hero-visual, body');
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const scrollToDemo = (): void => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      <LoaderScreen hidden={booted} />

      <header className="topnav" ref={navRef} id="topnav">
        <div className="container topnav-inner">
          <a className="logo" href="#top">NoteLoom<sup>®</sup></a>
          <nav>
            <a href="#platform">Platform</a>
            <a href="#modules">Modules</a>
            <a href="#ai">AI</a>
            <a href="#cta">Reach us</a>
          </nav>
          <div className="nav-actions">
            <Link className="nav-signin" to="/login">Sign in</Link>
            <ThemeSlider theme={theme} onToggle={setTheme} />
          </div>
        </div>
      </header>

      <main id="content">
        <section className="hero">
          <video className="hero-video" autoPlay loop muted playsInline aria-hidden="true" src={HERO_VIDEO} />
          <div className="hero-scrim" aria-hidden="true" />

          <div className="container">
            <div className="hero-inner">
              <div className="hero-copy">
                <h1 style={{ color: '#ffffff' }}>
                  Every academic thread, <span className="grad">woven into one calm system.</span>
                </h1>
                <p className="hero-sub">
                  NoteLoom replaces scattered campus portals with a single, AI-first platform —
                  learning, examinations, library, and administration in one quiet, trustworthy place.
                </p>
                <div className="hero-cta-row">
                  <Link className="btn-primary-xl btn-xl" to="/login">
                    Get Started <span className="arrow">→</span>
                  </Link>
                  <button className="btn-ghost-xl btn-xl" type="button" onClick={scrollToDemo}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                    Watch demo
                  </button>
                </div>
                <ul className="hero-usps">
                  {USPS.map((u) => (
                    <li className="hero-usp" key={u.title}>
                      <Icon name={u.icon} />
                      <span>
                        <b>{u.title}</b>
                        <span>{u.desc}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hero-visual" ref={demoRef} id="hero-demo" aria-hidden="true">
                <div className="demo-frame">
                  <div className="demo-bar">
                    <span className="dot" /><span className="dot" /><span className="dot" />
                    <span className="url">app.noteloom.edu</span>
                  </div>
                  <div className="demo-body">
                    <div className="demo-side">
                      <span className="side-logo">NoteLoom<sup>®</sup></span>
                      <span className="side-item is-active">Dashboard</span>
                      <span className="side-item">Classes</span>
                      <span className="side-item">AI Tutor</span>
                      <span className="side-item">Exams</span>
                      <span className="side-item">Library</span>
                    </div>
                    <div className="demo-main">
                      <div className="demo-greeting">Good morning, <b>Aarav</b> · Term 6</div>
                      <div className="demo-cards">
                        {DEMO_STATS.map((s) => (
                          <div className="demo-stat" key={s.lbl}>
                            <span className="lbl">{s.lbl}</span>
                            <span className="val">{s.val}</span>
                            <span className={`delta${s.up ? ' up' : ''}`}>{s.delta}</span>
                          </div>
                        ))}
                      </div>
                      <div className="demo-panel">
                        <div className="p-head">Week progress <span>MON · FRI</span></div>
                        <div className="demo-progress"><i /></div>
                      </div>
                      <div className="demo-ai">
                        <span className="ai-ic">✦</span>
                        <p><b>AI tutor:</b> break the syllabus into a 6-week plan — start with Module 2 and I'll quiz you on Friday.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {CHIPS.map((c) => (
                  <div className={`hero-chip hero-chip--${c.pos}`} key={c.title}>
                    <span className="chip-ic"><Icon name={c.icon} /></span>
                    <span>{c.title}<small>{c.sub}</small></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <span className="scroll-cue">scroll</span>
        </section>

        <section className="section" id="platform">
          <div className="container">
            <div className="sec-head">
              <p className="eyebrow">One platform · Five roles</p>
              <h2>Every part of academic life, on one trusted system.</h2>
              <p className="lead">
                From first login to final results, each role sees exactly the workflows it needs —
                with strict tenant isolation and a complete audit trail behind it all.
              </p>
            </div>
            <div className="role-row">
              {ROLES.map((r) => (
                <div className="role" key={r.code}>
                  <code>{r.code}</code>
                  <div>
                    <h3>{r.name}</h3>
                    <p>{r.desc}</p>
                  </div>
                  <span className="role-meta">{r.meta[0]}<br />{r.meta[1]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="modules">
          <div className="container">
            <div className="sec-head">
              <p className="eyebrow">Integrated modules</p>
              <h2>No more hopping between portals.</h2>
              <p className="lead">A single sign-on and one coherent surface for every academic workflow — student services, LMS, examinations, library, and administration.</p>
            </div>
            <div className="mod-grid">
              {MODULES.map((m) => (
                <div className="mod" key={m.title}>
                  <span className="mod-icon"><Icon name={m.icon} /></span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                  <ul>{m.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section ai" id="ai">
          <div className="container">
            <div className="sec-head">
              <p className="eyebrow">AI, woven throughout</p>
              <h2>Calm assistance for every academic task.</h2>
              <p className="lead">AI helps at each step — never taking over. Hybrid Gemini with a Cloudflare fallback keeps it dependable.</p>
            </div>
            <div className="ai-grid">
              {AI_CELLS.map((c) => (
                <div className="ai-cell" key={c.num}>
                  <span className="ai-num">{c.num}</span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
            <p className="meta ai-note">Enterprise-grade auditability on every AI action, by default.</p>
          </div>
        </section>

        <section className="section cta" id="cta">
          <div className="container">
            <p className="eyebrow" style={{ marginInline: 'auto' }}>From first login to final results</p>
            <h2>Your institution’s academic life, quietly on one loom.</h2>
            <p className="lead">See how NoteLoom unifies portals, learning, examinations, and administration for students, faculty, and staff.</p>
            <div className="hero-cta" style={{ marginTop: 44 }}>
              <Link className="btn-primary liquid-glass" to="/login">
                Begin journey <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="pagefoot">
        <div className="container pagefoot-inner">
          <a className="logo" href="#top">NoteLoom<sup>®</sup></a>
          <nav style={{ display: 'flex', gap: 26 }}>
            <a className="foot-link" href="#platform">Platform</a>
            <a className="foot-link" href="#modules">Modules</a>
            <a className="foot-link" href="#ai">AI</a>
            <a className="foot-link" href="#cta">Reach us</a>
          </nav>
          <span className="meta">Academic Operating System · contact@noteloom.edu</span>
        </div>
        <div className="container pagefoot-inner" style={{ marginTop: 22 }}>
          <span>© 2026 NoteLoom · Built for universities and colleges</span>
        </div>
      </footer>
    </>
  );
}