import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { Avatar } from './Avatar';
import { MoonOrb } from './MoonlitArtwork';

interface ContactFooterProps {
  profile: ProfileData;
  onDownloadCv: () => void;
}

export function ContactFooter({ profile, onDownloadCv }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden scroll-mt-20 pt-14 pb-10 sm:pt-16">
      {/* Rising lunar horizon artwork at bottom of footer (matching Mockup 4) */}
      <MoonOrb
        idSuffix="footer"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-60 w-60 -translate-x-1/2 opacity-50 sm:h-72 sm:w-72"
      />
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-55"
      >
        <path
          d="M0 95 L180 72 L340 84 L510 58 L720 74 L920 52 L1110 78 L1280 62 L1440 88 V120 H0 Z"
          fill="var(--bg-elevated)"
          stroke="var(--orbit-line)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-4">
            <h2 className="shrink-0 font-serif-display text-3xl font-medium tracking-tight text-[var(--text)] sm:text-[2.35rem]">
              Contact
            </h2>
            <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Let’s connect to discuss AI systems, LLM backend roles, collaboration, or private
            repository walkthroughs.
          </p>
        </div>

        {/* Clean editorial split matching Mockup 4 */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5 flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[var(--accent-border)] bg-[var(--bg-subtle)]">
              <Avatar
                src={profile.avatarUrl}
                alt={`Portrait of ${profile.name}`}
                initials={profile.initials}
                className="h-full w-full text-lg"
              />
            </div>
            <div>
              <h3 className="font-serif-display text-2xl font-medium text-[var(--text)]">
                {profile.name}
              </h3>
              <p className="text-sm font-medium text-[var(--text-secondary)]">{profile.role}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.location} · {profile.timezone}
              </p>
            </div>
          </div>

          <div className="hidden md:block md:col-span-1 h-24 w-px justify-self-center bg-[var(--border)]" aria-hidden="true" />

          {/* 2x2 outlined contact buttons matching Mockup 4 */}
          <div className="md:col-span-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 px-4 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-[var(--accent)]" /> : <Mail className="h-4 w-4 text-[var(--accent)]" />}
              <span>{copied ? 'Email Copied' : 'Email'}</span>
              {!copied && <Copy className="ml-0.5 h-3 w-3 text-[var(--text-muted)]" />}
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 px-4 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4 text-[var(--accent)]" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.huggingfaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 px-4 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span className="font-mono text-xs font-bold text-[var(--accent)]">HF</span>
              <span>Hugging Face</span>
            </a>

            <button
              type="button"
              onClick={onDownloadCv}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 px-4 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              <Download className="h-4 w-4 text-[var(--accent)]" />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? `Email address ${profile.email} copied to clipboard.` : ''}
        </span>

        {/* Secondary links row */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)]">
          <a href={`mailto:${profile.email}`} className="font-mono hover:text-[var(--accent)]">
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1 font-mono hover:text-[var(--accent)]"
          >
            <Phone className="h-3 w-3 text-[var(--accent)]" />
            {profile.phone}
          </a>
          <a
            href={profile.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono hover:text-[var(--accent)]"
          >
            <ExternalLink className="h-3 w-3 text-[var(--accent)]" />
            {profile.shopLabel}
          </a>
          {profile.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono hover:text-[var(--accent)]"
            >
              <Linkedin className="h-3 w-3 text-[var(--accent)]" />
              LinkedIn
            </a>
          )}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-5 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.role}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-mono text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
