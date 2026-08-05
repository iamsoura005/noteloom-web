import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import gsap from 'gsap';

import { LoaderScreen } from '../components/loaders/LoaderScreen';
import { ThemeToggle } from '../components/app/ThemeToggle';
import { useTheme } from '../hooks/useTheme';
import { useBootLoader } from '../hooks/useBootLoader';
import { useNavGlass } from '../hooks/useNavGlass';
import type { LoginRoleRow, Role } from '../types';

const ROLES: LoginRoleRow[] = [
  { label: 'Student', code: 'DASHBOARD · AI TUTOR' },
  { label: 'Faculty', code: 'CLASSROOMS · AI WORKSPACE' },
  { label: 'Controller of Examinations', code: 'EXAM PIPELINE' },
  { label: 'College Admin', code: 'USERS · REPORTS' },
  { label: 'IT System Admin', code: 'TENANTS · CONFIG' },
];

const ROLE_PICKER: { role: Role; label: string }[] = [
  { role: 'Student', label: 'Student' },
  { role: 'Faculty', label: 'Faculty' },
  { role: 'Controller of Examinations', label: 'COE' },
  { role: 'College Admin', label: 'College Admin' },
  { role: 'IT System Admin', label: 'IT System Admin' },
];

const DESTINATIONS: Record<Role, string> = {
  'Student': '/student',
  'Faculty': '/faculty',
  'Controller of Examinations': '/coe',
  'College Admin': '/admin',
  'IT System Admin': '/it-admin',
};

type Signing = 'idle' | 'signing' | 'welcome';

export function Login(): JSX.Element {
  const [theme, setTheme] = useTheme();
  const booted = useBootLoader(3000);
  const navRef = useRef<HTMLElement | null>(null);
  useNavGlass(navRef);

  const navigate = useNavigate();

  const [chosenRole, setChosenRole] = useState<Role | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [roleError, setRoleError] = useState(false);
  const [signing, setSigning] = useState<Signing>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = document.querySelectorAll('.brand-side .animate-fade-rise, .brand-side h1, .brand-side .lead, .brand-side .role-list, .brand-side .secure-note');
    if (els.length) {
      gsap.from(els, { y: 26, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out', delay: 3, clearProps: 'transform,opacity' });
    }
    const cardEls = document.querySelectorAll('.form-card.animate-fade-rise-delay, .form-card .form-head, .form-card .role-picker, .form-card .field, .form-card .submit-row');
    if (cardEls.length) {
      gsap.from(cardEls, { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', delay: 3.15, clearProps: 'transform,opacity' });
    }
    const hov = document.querySelectorAll('.btn, .btn-primary, .cta, .role-btn');
    hov.forEach((b) => {
      const hi = (): void => {
        gsap.to(b, { scale: 1.03, duration: 0.18, ease: 'power2.out', transformOrigin: '50% 50%' });
      };
      const lo = (): void => {
        gsap.to(b, { scale: 1, duration: 0.18, ease: 'power2.out' });
      };
      b.addEventListener('mouseenter', hi);
      b.addEventListener('mouseleave', lo);
    });
    gsap.fromTo('body', { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 3, ease: 'power1.out' });
    return () => {
      gsap.killTweensOf('body');
    };
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const pickRole = (role: Role): void => {
    setChosenRole(role);
    setRoleError(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (signing !== 'idle') return;

    let valid = true;

    if (!chosenRole) {
      setRoleError(true);
      valid = false;
    } else {
      setRoleError(false);
    }

    const isUser = email.trim() === 'user' && password.trim() === 'user';
    if (!isUser) {
      setError("Please use 'user' for both email and password.");
      valid = false;
    } else {
      setError(null);
    }
    if (!valid) return;

    setSigning('signing');
    timers.current.push(
      window.setTimeout(() => {
        setSigning('welcome');
        timers.current.push(
          window.setTimeout(() => {
            navigate(DESTINATIONS[chosenRole as Role] ?? '/student');
          }, 1000),
        );
      }, 1200),
    );
  };

  const submitLabel = (): JSX.Element => {
    if (signing === 'signing') {
      return <>Signing in as {chosenRole ?? ''} <span className="arrow">…</span></>;
    }
    if (signing === 'welcome') {
      return <>Welcome to NoteLoom <span className="arrow">→</span></>;
    }
    return <>Sign in <span className="arrow">→</span></>;
  };

  return (
    <>
      <LoaderScreen hidden={booted} />

      <header className="topnav" ref={navRef} id="topnav">
        <div className="container topnav-inner">
          <Link className="logo" to="/">NoteLoom<sup>®</sup></Link>
          <div className="nav-actions">
            <Link className="nav-back" to="/">← Back to site</Link>
            <ThemeToggle theme={theme} onToggle={setTheme} />
          </div>
        </div>
      </header>

      <main id="content">
        <div className="login-screen">
          <div className="weave" aria-hidden="true" />

          <div className="container login-card">
            <div className="brand-side animate-fade-rise">
              <p className="eyebrow">Academic Operating System</p>
              <h1>Your campus, <em>woven on one quiet loom.</em></h1>
              <p className="lead">
                One secure sign-in opens every academic thread — learning, examinations,
                library, and administration — for students, faculty, and staff.
              </p>
              <div className="role-list">
                {ROLES.map((r) => (
                  <div className="role" key={r.label}>
                    <span>{r.label}</span>
                    <code>{r.code}</code>
                  </div>
                ))}
              </div>
              <p className="meta secure-note">JWT · OTP · SSO / OIDC — enterprise-grade audit trail on every access.</p>
            </div>

            <form className="form-card animate-fade-rise-delay" noValidate onSubmit={handleSubmit}>
              <div className="form-head">
                <p className="eyebrow">Secure sign-in</p>
                <h2 className="form-title">Welcome,<span>one sign-in for every academic thread.</span></h2>
              </div>

              <span className="roles-label" id="roles-label">Sign in as</span>
              <div className="role-picker" role="group" aria-labelledby="roles-label">
                {ROLE_PICKER.map((o) => (
                  <button
                    key={o.role}
                    type="button"
                    className={`role-btn${chosenRole === o.role ? ' is-selected' : ''}`}
                    style={roleError && !chosenRole ? { borderColor: '#d9534f' } : undefined}
                    onClick={() => pickRole(o.role)}
                  >
                    {o.label}<span className="mark">✦</span>
                  </button>
                ))}
              </div>

              <div className="field">
                <label htmlFor="email">Institutional email</label>
                <input
                  className="input"
                  id="email"
                  name="email"
                  placeholder="you@university.edu"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="password">Password</label>
                <input
                  className="input"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="field-row">
                <label className="remember">
                  <input type="checkbox" name="remember" />
                  Remember me
                </label>
                <a className="forgot" href="#forgot">Forgot password?</a>
              </div>

              {error ? (
                <p style={{ color: '#d9534f', fontSize: 13.5, marginTop: 12, textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
                  {error}
                </p>
              ) : null}

              <button className="submit liquid-glass" type="submit" disabled={signing !== 'idle'}>
                {submitLabel()}
              </button>

              <div className="divider">or continue with SSO</div>

              <div className="sso-row">
                <button className="button-log sso-google" type="button" aria-label="Sign in with Google">
                  <span className="sr-only">Google</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.27-2.09 3.56-5.17 3.56-8.82z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.27 14.29A7.13 7.13 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.99 11.99 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
                  </svg>
                </button>
                <button className="button-log sso-microsoft" type="button" aria-label="Sign in with Microsoft">
                  <span className="sr-only">Microsoft</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022" />
                    <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00" />
                    <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF" />
                    <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900" />
                  </svg>
                </button>
                <button className="button-log sso-institution" type="button" aria-label="Sign in with Institution SSO">
                  <span className="sr-only">Institution SSO</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                </button>
              </div>

              <p className="form-note">
                First time here? Your institution issues your credentials — request access
                through your college's IT admin. <a href="/#cta">Contact your institution</a>.
                <span className="demo-cred">Prototype demo sign-in · <b>user</b> / <b>user</b></span>
              </p>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}