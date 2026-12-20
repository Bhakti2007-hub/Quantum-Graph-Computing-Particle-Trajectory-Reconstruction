import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, RefreshCw } from 'lucide-react';
import { QgTrackLogo } from '../brand/QgTrackLogo';
import type { ConnectionState } from '../../types/api';

export interface NavItem {
  to: string;
  label: string;
  short: string;
  phase?: number;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Intro', short: 'Home' },
  { to: '/observatory', label: 'Observatory', short: 'Obs' },
  { to: '/events', label: 'Events', short: 'Evt', phase: 2 },
  { to: '/graph', label: 'Graph', short: 'Grph', phase: 3 },
  { to: '/quantum', label: 'Quantum Lab', short: 'QLab', phase: 5 },
  { to: '/experiments', label: 'Experiments', short: 'Exp', phase: 6 },
  { to: '/results', label: 'Results', short: 'Res', phase: 7 },
  { to: '/research', label: 'Research', short: 'Note' },
  { to: '/docs', label: 'Docs', short: 'Docs' },
];

interface AppShellProps {
  apiState: ConnectionState;
  latencyMs: number | null;
  onRefreshApi: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  apiState,
  latencyMs,
  onRefreshApi,
  children,
}) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const statusColor =
    apiState === 'connected'
      ? 'bg-toxic-parrot'
      : apiState === 'checking'
        ? 'bg-toxic-acid'
        : 'bg-toxic-error';

  const statusText =
    apiState === 'connected'
      ? latencyMs !== null
        ? `API ${latencyMs}ms`
        : 'API OK'
      : apiState === 'checking'
        ? 'API ...'
        : 'API OFF';

  return (
    <div className="min-h-screen flex flex-col bg-toxic-black text-toxic-text">
      {/* Persistent minimal instrument header */}
      <header className="sticky top-0 z-50 h-14 bg-toxic-deep/95 backdrop-blur-md border-b border-toxic-border">
        <div className="h-full max-w-[1680px] mx-auto px-4 lg:px-6 flex items-center justify-between gap-4">
          <NavLink
            to="/"
            className="shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-toxic-parrot"
            onClick={() => setMobileOpen(false)}
          >
            <QgTrackLogo size={30} showWordmark />
          </NavLink>

          {/* Desktop horizontal instrument rail */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5 h-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative h-full px-3 flex items-center gap-1.5 text-[0.78rem] font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-toxic-acid'
                      : 'text-toxic-muted hover:text-toxic-text'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.phase && (
                    <span className="font-mono text-[0.58rem] px-1 py-px border border-toxic-border/80 text-toxic-muted/80 leading-none">
                      P{item.phase}
                    </span>
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rail"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-toxic-parrot shadow-parrot"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right status cluster & mobile menu button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onRefreshApi}
              title="Re-check FastAPI backend health endpoint"
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 border border-toxic-border bg-toxic-black/70 hover:border-toxic-parrot/70 transition-colors text-[0.7rem] font-mono text-toxic-muted hover:text-toxic-text"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${statusColor} ${
                  apiState === 'checking' ? 'animate-pulse' : ''
                }`}
              />
              <span>{statusText}</span>
              <RefreshCw className="w-3 h-3 opacity-60" />
            </button>

            <span className="hidden md:inline-block font-mono text-[0.65rem] tracking-[0.14em] uppercase px-2 py-1 border border-toxic-violet/70 bg-toxic-elevated/80 text-toxic-parrot">
              Phase 1
            </span>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden p-2 border border-toxic-border bg-toxic-black/60 text-toxic-text hover:border-toxic-parrot transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="xl:hidden overflow-hidden bg-toxic-deep border-b border-toxic-border sticky top-14 z-40"
          >
            <div className="max-w-[1680px] mx-auto px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 border text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-toxic-parrot bg-toxic-elevated text-toxic-acid'
                        : 'border-toxic-border/70 bg-toxic-black/40 text-toxic-muted hover:text-toxic-text'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.phase && (
                      <span className="font-mono text-[0.6rem] text-toxic-muted">
                        P{item.phase}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
            <div className="px-4 pb-3 flex items-center justify-between text-[0.7rem] font-mono text-toxic-muted">
              <button
                type="button"
                onClick={onRefreshApi}
                className="inline-flex items-center gap-2 px-2.5 py-1 border border-toxic-border bg-toxic-black/60 text-toxic-text"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusColor}`} />
                <span>{statusText}</span>
              </button>
              <span className="text-toxic-parrot uppercase tracking-[0.14em]">Phase 1 Build</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  );
};
