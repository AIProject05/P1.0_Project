import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  profile: ProfileData;
  onDownloadCv: () => void;
  onNavigateAllProjects: () => void;
  onNavigateHighlights: () => void;
}

const NAV_ITEMS = [
  { id: 'highlights', label: 'Highlights' },
  { id: 'projects', label: 'All Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({
  profile,
  onDownloadCv,
  onNavigateAllProjects,
  onNavigateHighlights,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: (typeof NAV_ITEMS)[number]['id']) => {
    setMenuOpen(false);
    if (id === 'highlights') {
      onNavigateHighlights();
      return;
    }
    if (id === 'projects') {
      onNavigateAllProjects();
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[var(--border)] bg-[var(--bg-header)] backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--bg-header)]/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 whitespace-nowrap text-[var(--text)] focus-visible:rounded-md"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] font-mono text-xs font-semibold tracking-tight transition-colors group-hover:border-[var(--accent-border)]">
            <span className="text-[var(--text)]">C</span>
            <span className="text-[var(--accent)]">L</span>
          </span>
          <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] cursor-pointer whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex md:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex w-full items-center rounded-md px-3 py-2.5 text-left text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDownloadCv();
              }}
              className="mt-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download CV
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
