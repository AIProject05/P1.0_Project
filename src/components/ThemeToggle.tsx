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
      aria-label={isMoon ? 'Moon theme active — switch to light theme' : 'Switch to navy moon theme'}
      title={isMoon ? 'Moon theme · Switch to light' : 'Switch to navy moon theme'}
      className="inline-flex h-9 items-center gap-1.5 shrink-0 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
    >
      {isMoon ? (
        <Moon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Sun className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      )}
      <span className="hidden lg:inline font-mono text-[11px] font-medium">
        {isMoon ? 'Moon' : 'Light'}
      </span>
    </button>
  );
}
