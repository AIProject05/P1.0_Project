import {
  ArrowDownRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
} from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { hasPublicAsset, triggerFileDownload } from '../utils/assets';
import { Avatar } from './Avatar';

interface HeroProps {
  profile: ProfileData;
  onViewFeatured: () => void;
  onDownloadCv: () => void;
}

export function Hero({ profile, onViewFeatured, onDownloadCv }: HeroProps) {
  const showExpandedCv =
    Boolean(profile.expandedCvUrl) && hasPublicAsset(profile.expandedCvUrl);
  const hiringPitch = profile.availability
    ? `${profile.hiringPitchPrefix} · ${profile.availability}`
    : profile.hiringPitchPrefix;

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border)]">
      {/* Subtle moonlit navy atmosphere + architectural dot grid behind hero */}
      <div className="hero-moon-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Crisp crescent moon mark & pinpoint stars (dark/moon mode only) */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-2 hidden h-56 w-56 opacity-0 transition-opacity dark:opacity-100 sm:block lg:right-4 lg:top-4 lg:h-64 lg:w-64"
      >
        <defs>
          <radialGradient id="hero-moon-fill" cx="32%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#bae6fd" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#5cc6ff" stopOpacity="0.08" />
          </radialGradient>
          <mask id="hero-crescent-mask">
            <rect width="240" height="240" fill="white" />
            <circle cx="150" cy="84" r="56" fill="black" />
          </mask>
        </defs>
        <circle
          cx="126"
          cy="102"
          r="58"
          fill="url(#hero-moon-fill)"
          mask="url(#hero-crescent-mask)"
        />
        <circle cx="52" cy="48" r="1.7" fill="#fef3c7" opacity="0.82" />
        <circle cx="188" cy="36" r="1.3" fill="#e0f2fe" opacity="0.72" />
        <circle cx="42" cy="144" r="1.2" fill="#93c5fd" opacity="0.6" />
        <circle cx="204" cy="166" r="1.6" fill="#fef3c7" opacity="0.62" />
        <circle cx="88" cy="196" r="1.1" fill="#bae6fd" opacity="0.55" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Primary value proposition */}
          <div className="lg:col-span-8">
            {/* Hiring pitch + Language edge badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {hiringPitch}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--highlight-text)]">
                <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
                {profile.languageBadge}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {profile.name}
              <span className="mt-1.5 block text-xl font-semibold tracking-tight text-[var(--accent)] sm:text-2xl lg:text-[1.75rem]">
                {profile.role}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.04rem]">
              {profile.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewFeatured}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 cursor-pointer"
              >
                View Featured Work
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download CV
              </button>

              {showExpandedCv && (
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(profile.expandedCvUrl, profile.expandedCvFilename)
                  }
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg px-3 text-xs font-mono font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  19-page Appendix PDF
                </button>
              )}
            </div>

            {/* Social / External links */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[var(--text-secondary)]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <Github className="h-4 w-4 text-[var(--text-muted)]" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.huggingfaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <span className="font-mono text-xs font-semibold text-[var(--accent)]" aria-hidden="true">
                  HF
                </span>
                <span>Hugging Face</span>
              </a>

              <a
                href={profile.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                <span className="font-mono text-[13px]">{profile.shopLabel}</span>
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--text-muted)]" />
                  <span>LinkedIn</span>
                </a>
              )}

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <Mail className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="font-mono text-[13px]">{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Restrained portrait frame */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[270px] sm:max-w-[288px]">
              <div className="surface-card overflow-hidden rounded-xl p-2">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]">
                  <Avatar
                    src={profile.avatarUrl}
                    alt={`Portrait of ${profile.name}, AI Engineer`}
                    initials={profile.initials}
                    className="h-full w-full text-4xl"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1 pb-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>{profile.location}</span>
                  <span className="text-[var(--text-secondary)]">{profile.timezone}</span>
                </div>
              </div>
              {/* Subtle corner registration ticks */}
              <span
                className="pointer-events-none absolute -right-1.5 -top-1.5 h-3 w-3 border-r-2 border-t-2 border-[var(--accent)] opacity-70"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b-2 border-l-2 border-[var(--accent)] opacity-70"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Compact 4-item credibility strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4">
          {profile.credibilityStrip.map((stat) => (
            <div
              key={stat.label}
              className="surface-card rounded-lg border-t-2 border-t-[var(--accent)] px-4 py-3.5"
            >
              <div className="font-mono text-lg font-bold tracking-tight text-[var(--text)] sm:text-xl">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
