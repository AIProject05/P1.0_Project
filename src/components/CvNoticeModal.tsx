import { useEffect, useRef } from 'react';
import { FileText, Mail, Printer, X } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

interface CvNoticeModalProps {
  open: boolean;
  profile: ProfileData;
  onClose: () => void;
}

export function CvNoticeModal({ open, profile, onClose }: CvNoticeModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-notice-title"
    >
      <div
        className="drawer-backdrop fixed inset-0 bg-black/65 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="modal-panel relative z-10 w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-elevated)]">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <FileText className="h-4 w-4" />
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 id="cv-notice-title" className="mt-4 text-lg font-bold text-[var(--text)]">
          CV PDF pending upload
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          The downloadable PDF hasn’t been placed at{' '}
          <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent)] border border-[var(--border)]">
            public{profile.shortCvUrl}
          </code>{' '}
          yet. In the meantime, you can request the latest CV by email or print a clean copy of
          this page.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(
              'CV Request — Châu Minh Lộc (AI Engineer)',
            )}`}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            <Mail className="h-3.5 w-3.5" />
            Request CV via Email
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => window.print(), 100);
            }}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Page
          </button>
        </div>
      </div>
    </div>
  );
}
