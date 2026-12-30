import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { applyTheme, getInitialTheme } from '../utils/assets';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => getInitialTheme());

  const handleToggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
  };

  const isMoon = theme === 'dark';

  return (
    <button
      type="button"
      onClick={handleToggle}
      role="switch"
      aria-checked={!isMoon}
      aria-label={
        isMoon
          ? 'Moon mode active — switch to Daylight mode'
          : 'Daylight mode active — switch to Moon mode'
      }
      title={isMoon ? 'Moon Mode · Switch to Daylight' : 'Daylight Mode · Switch to Moon'}
      className="relative inline-flex h-8 w-[64px] shrink-0 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5 transition-colors hover:border-[var(--accent-border)] cursor-pointer"
    >
      {/* Active sliding pill */}
      <span
        aria-hidden="true"
        className={`absolute top-0.5 h-[26px] w-[28px] rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] transition-transform duration-200 ${
          isMoon ? 'translate-x-0' : 'translate-x-[30px]'
        }`}
      />
      <span
        className={`relative z-10 flex h-full w-1/2 items-center justify-center transition-colors ${
          isMoon ? 'text-[var(--accent-bright)]' : 'text-[var(--text-muted)]'
        }`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span
        className={`relative z-10 flex h-full w-1/2 items-center justify-center transition-colors ${
          !isMoon ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
        }`}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}
