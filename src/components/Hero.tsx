import {
  ArrowRight,
  Box,
  Briefcase,
  Database,
  Download,
  FileText,
  Layers,
  MessageSquareText,
  Settings,
} from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { hasPublicAsset, triggerFileDownload } from '../utils/assets';
import { HorizonArc, MoonOrb, StarfieldDots } from './MoonlitArtwork';

interface HeroProps {
  profile: ProfileData;
  onViewFeatured: () => void;
  onDownloadCv: () => void;
}

const PIPELINE_NODES = [
  { id: 'ingestion', label: 'Ingestion', Icon: FileText, active: false },
  { id: 'retrieval', label: 'Retrieval', Icon: Database, active: true },
  { id: 'orchestration', label: 'Orchestration', Icon: Settings, active: false },
  { id: 'response', label: 'Response', Icon: MessageSquareText, active: false },
] as const;

const SUMMARY_STATS = [
  { value: '2', label: 'AI Engineer Roles', Icon: Briefcase },
  { value: '17', label: 'Documented Projects', Icon: Layers },
  { value: '4', label: 'Independent Apps', Icon: Box },
] as const;

export function Hero({ profile, onViewFeatured, onDownloadCv }: HeroProps) {
  const showExpandedCv =
    Boolean(profile.expandedCvUrl) && hasPublicAsset(profile.expandedCvUrl);

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border)]">
      {/* Subtle celestial atmosphere & star dots */}
      <div className="hero-moon-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <StarfieldDots className="pointer-events-none absolute inset-x-0 top-0 h-72 w-full opacity-75" />

      {/* Detailed etched moon orb */}
      <MoonOrb
        idSuffix="hero"
        className="absolute -right-8 top-1 h-40 w-40 opacity-85 sm:right-2 sm:top-2 sm:h-48 sm:w-48 lg:right-8 lg:top-1 lg:h-52 lg:w-52"
      />

      {/* Sweeping curved planetary horizon rising behind the lower hero */}
      <HorizonArc
        idSuffix="hero"
        className="absolute bottom-14 left-1/2 h-44 w-[135%] max-w-[1440px] -translate-x-1/2 opacity-90 sm:bottom-16 sm:h-56 lg:bottom-12 lg:left-[62%] lg:w-[920px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left column: editorial serif headline & CTAs */}
          <div className="lg:col-span-5 relative z-10">
            <div className="mb-5 h-px w-8 bg-[var(--accent)] opacity-75" aria-hidden="true" />

            <h1 className="font-serif-display text-[2.65rem] font-medium leading-[1.06] tracking-[-0.015em] text-[var(--text)] sm:text-[3.25rem] lg:text-[3.45rem]">
              AI Systems Engineer for Real-World Applications
            </h1>

            <p className="mt-5 max-w-md text-[0.95rem] leading-[1.65] text-[var(--text-secondary)] sm:text-[1rem]">
              Designing and building AI backend systems, including RAG, agent orchestration, and
              practical applications that turn information into reliable, useful solutions.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewFeatured}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent-pill)] px-5 text-sm font-semibold text-[var(--accent-pill-ink)] transition-all hover:brightness-105 cursor-pointer"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/70 px-5 text-sm font-semibold text-[var(--text)] backdrop-blur-sm transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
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
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-xs font-mono font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Appendix PDF
                </button>
              )}
            </div>
          </div>

          {/* Right column: 4-node orbital AI systems pipeline */}
          <div className="lg:col-span-7 relative z-10 lg:pt-8">
            <div className="relative mx-auto max-w-2xl py-6 sm:py-8">
              {/* Decorative orbital guide line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px -translate-y-4 bg-gradient-to-r from-transparent via-[var(--orbit-line)] to-transparent sm:block"
              />
              {/* Vertical crosshair axis */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--orbit-line)] to-transparent sm:block"
              />

              <div className="grid grid-cols-2 gap-y-6 gap-x-4 sm:flex sm:items-start sm:justify-between sm:gap-2">
                {PIPELINE_NODES.map((node, idx) => {
                  const Icon = node.Icon;
                  return (
                    <div key={node.id} className="relative flex flex-1 flex-col items-center">
                      <div className="flex w-full items-center justify-center">
                        {/* Left connector arrow on sm+ */}
                        {idx > 0 && (
                          <span
                            aria-hidden="true"
                            className="hidden sm:flex flex-1 items-center justify-center pr-1 text-[var(--text-muted)]"
                          >
                            <span className="h-px w-full bg-[var(--orbit-line)]" />
                            <ArrowRight className="-ml-1.5 h-3.5 w-3.5 shrink-0 opacity-80" />
                          </span>
                        )}

                        {/* Orbital dashed halo ring */}
                        <div className="relative flex h-[86px] w-[86px] shrink-0 items-center justify-center rounded-full border border-dashed border-[var(--orbit-line)] sm:h-[96px] sm:w-[96px]">
                          <div
                            className={`flex h-[68px] w-[68px] items-center justify-center rounded-full border bg-[var(--bg-elevated)]/85 backdrop-blur-sm transition-all sm:h-[76px] sm:w-[76px] ${
                              node.active
                                ? 'border-[var(--accent)] text-[var(--accent-bright)] node-glow'
                                : 'border-[var(--border-strong)] text-[var(--text)]'
                            }`}
                          >
                            <Icon className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
                          </div>
                        </div>

                        {/* Right spacer line to balance alignment */}
                        {idx < PIPELINE_NODES.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="hidden sm:block flex-1 h-px bg-[var(--orbit-line)]"
                          />
                        )}
                      </div>

                      <span
                        className={`mt-3 text-[13px] font-medium tracking-wide sm:text-sm ${
                          node.active ? 'text-[var(--text)] font-semibold' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {node.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Unified 3-part stats strip */}
        <div className="relative z-10 mt-8 sm:mt-10">
          <div className="surface-card grid grid-cols-1 divide-y divide-[var(--border)] rounded-xl bg-[var(--bg-elevated)]/80 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {SUMMARY_STATS.map((stat) => {
              const Icon = stat.Icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center justify-center gap-3 px-5 py-3.5 sm:py-4"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 stroke-[1.5] text-[var(--text-secondary)]"
                    aria-hidden="true"
                  />
                  <span className="font-serif-display text-2xl font-semibold leading-none text-[var(--text)]">
                    {stat.value}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-secondary)]">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
