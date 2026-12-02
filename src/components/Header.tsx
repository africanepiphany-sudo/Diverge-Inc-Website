import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { RouteId } from '../types';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'perspectives', label: 'Perspectives' },
  { id: 'contact', label: 'Contact' },
];

export function Header({
  currentRoute,
  onNavigate,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (id: RouteId) =>
    currentRoute === id ||
    (id === 'products' &&
      (currentRoute === 'neon' || currentRoute === 'photolens'));

  const handleLinkClick = (route: RouteId) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline-variant/40 bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-8 px-6 lg:px-12">
        {/* Zone 1: Clean single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex shrink-0 items-center gap-3 rounded text-left whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              rx="4"
              className="fill-surface-container stroke-outline-variant"
              strokeWidth="1.2"
            />
            <path
              d="M9 22L16 9L23 22"
              className="stroke-primary"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 15L22 10"
              className="stroke-secondary"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="16" cy="9" r="2" className="fill-primary" />
          </svg>
          <span className="font-display text-lg font-semibold tracking-tight text-on-surface whitespace-nowrap">
            Diverge Inc.
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 rounded-sm pb-0.5 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? 'border-b-2 border-primary font-medium text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Single Primary Action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded border border-outline-variant/50 text-on-surface-variant transition-colors duration-150 hover:border-primary hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded bg-primary px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-on-primary transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:inline-flex"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded border border-outline-variant/50 text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-outline-variant/40 bg-surface-container-low px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded px-3 text-left text-sm transition-colors ${
                    active
                      ? 'bg-surface-container font-medium text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="font-mono text-xs text-primary">Active</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded bg-primary px-4 font-mono text-xs font-medium uppercase tracking-wider text-on-primary"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
