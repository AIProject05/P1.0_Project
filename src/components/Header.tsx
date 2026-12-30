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
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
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
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[var(--border)] bg-[var(--bg-header)] backdrop-blur-md'
          : 'border-[var(--border)]/70 bg-[var(--bg-header)]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHighlights();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex flex-col leading-tight whitespace-nowrap text-[var(--text)] focus-visible:rounded-md"
        >
          <span className="font-serif-display text-[1.22rem] font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
            {profile.name}
          </span>
          <span className="text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
            {profile.role}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="py-1 text-[13.5px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] cursor-pointer whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block h-5 w-px bg-[var(--border)]" aria-hidden="true" />
          <ThemeToggle />

          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/70 px-3.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer whitespace-nowrap"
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
              className="mt-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-pill)] px-4 text-sm font-semibold text-[var(--accent-pill-ink)] cursor-pointer"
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
