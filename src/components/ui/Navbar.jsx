import { motion } from 'framer-motion';
import { Moon, Sparkles, SunMedium, Vote } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useElection } from '../../context/ElectionContext';

const MotionSpan = motion.span;

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Process' },
  { to: '/scenarios', label: 'Scenarios' },
  { to: '/help', label: 'Help' },
];

export default function Navbar() {
  const { electionDayMode, guideMode, theme, toggleTheme } = useElection();

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--border-soft)] bg-[color:var(--surface-base)] backdrop-blur-2xl">
      <div className="page-wrap py-4">
        <div className="flex flex-wrap items-center gap-4 lg:flex-nowrap">
          <Link
            to="/"
            className="surface-card flex items-center gap-3 rounded-full px-4 py-3 transition hover:-translate-y-0.5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent-orange),var(--accent-green))] text-white shadow-[0_14px_28px_rgba(255,107,0,0.22)]">
              <Vote size={18} />
            </div>
            <div className="min-w-0 text-left">
              <p className="eyebrow">Election Assistant</p>
              <p className="truncate text-sm font-semibold text-[var(--text-strong)]">
                Clear election guidance
              </p>
            </div>
          </Link>

          <nav className="order-3 w-full lg:order-none lg:flex lg:flex-1 lg:justify-center">
            <div className="surface-card flex w-full items-center gap-1 overflow-x-auto rounded-full p-2 lg:w-auto">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'text-[var(--text-strong)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <MotionSpan
                          layoutId="route-nav-pill"
                          className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.1))] shadow-[inset_0_0_0_1px_rgba(255,107,0,0.08)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 xl:flex">
              {guideMode && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(255,107,0,0.22)] bg-[color:rgba(255,107,0,0.08)] px-3 py-2 text-xs font-semibold text-[color:var(--accent-orange)]">
                  <Sparkles size={13} />
                  Guide Mode
                </div>
              )}

              {electionDayMode && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(19,136,8,0.22)] bg-[color:rgba(19,136,8,0.08)] px-3 py-2 text-xs font-semibold text-[color:var(--accent-green)]">
                  <Sparkles size={13} />
                  Election Day Mode
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="surface-card inline-flex h-12 w-12 items-center justify-center rounded-full text-[var(--text-strong)] transition hover:-translate-y-0.5"
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {theme === 'dark' ? <SunMedium size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
