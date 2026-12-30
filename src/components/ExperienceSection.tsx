import { ArrowRight } from 'lucide-react';
import type { ExperienceItem, FilterTabId } from '../types/portfolio';
import { MoonOrb } from './MoonlitArtwork';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  onOpenProject: (projectId: string, trigger?: HTMLElement | null) => void;
  onExploreTab: (tab: FilterTabId) => void;
}

function RoleIllustration({ id }: { id: string }) {
  if (id === 'mitek') {
    return (
      <svg viewBox="0 0 180 96" className="hidden md:block h-24 w-44 shrink-0" fill="none" aria-hidden="true">
        <rect x="10" y="18" width="44" height="58" rx="6" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.3" />
        <line x1="18" y1="32" x2="46" y2="32" stroke="var(--svg-line)" strokeWidth="1.2" />
        <line x1="18" y1="42" x2="42" y2="42" stroke="var(--svg-line)" strokeWidth="1.2" opacity="0.7" />
        <line x1="18" y1="52" x2="38" y2="52" stroke="var(--svg-line)" strokeWidth="1.2" opacity="0.55" />
        <path d="M56 47 H74" stroke="var(--accent)" strokeWidth="1.3" />
        <ellipse cx="98" cy="34" rx="22" ry="8" fill="var(--svg-plane-top)" stroke="var(--accent)" strokeWidth="1.3" />
        <path d="M76 34 V60 C76 64.4 85.8 68 98 68 C110.2 68 120 64.4 120 60 V34" stroke="var(--svg-line)" strokeWidth="1.3" fill="var(--svg-plane)" />
        <ellipse cx="98" cy="47" rx="22" ry="7" stroke="var(--svg-stroke)" strokeWidth="1" fill="none" />
        <path d="M122 47 H138" stroke="var(--accent)" strokeWidth="1.3" />
        <rect x="140" y="30" width="32" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-line)" strokeWidth="1.3" />
        <circle cx="150" cy="44" r="1.8" fill="var(--accent)" />
        <circle cx="156" cy="44" r="1.8" fill="var(--accent)" />
        <circle cx="162" cy="44" r="1.8" fill="var(--accent)" />
      </svg>
    );
  }
  if (id === 'fpt') {
    return (
      <svg viewBox="0 0 180 96" className="hidden md:block h-24 w-44 shrink-0" fill="none" aria-hidden="true">
        <g transform="translate(62, 54)">
          <polygon points="0,-6 36,12 0,30 -36,12" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.2" />
          <polygon points="0,-20 36,-2 0,16 -36,-2" fill="var(--svg-plane)" stroke="var(--accent)" strokeWidth="1.3" />
          <polygon points="0,-34 36,-16 0,2 -36,-16" fill="var(--svg-plane-top)" stroke="var(--accent-bright)" strokeWidth="1.4" />
        </g>
        <path d="M100 38 H126 M126 38 V22 H142 M126 38 H142 M126 38 V54 H142" stroke="var(--svg-line)" strokeWidth="1.2" />
        <rect x="144" y="14" width="22" height="16" rx="4" fill="var(--svg-node)" stroke="var(--accent)" strokeWidth="1.2" />
        <rect x="144" y="34" width="22" height="16" rx="4" fill="var(--svg-node)" stroke="var(--svg-line)" strokeWidth="1.2" />
        <rect x="144" y="54" width="22" height="16" rx="4" fill="var(--svg-node)" stroke="var(--svg-line)" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 96" className="hidden md:block h-24 w-44 shrink-0" fill="none" aria-hidden="true">
      <g transform="translate(94, 62)">
        <polygon points="0,-10 38,8 0,26 -38,8" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.2" />
        <polygon points="0,-24 38,-6 0,12 -38,-6" fill="var(--svg-plane)" stroke="var(--accent)" strokeWidth="1.3" />
        <polygon points="0,-38 38,-20 0,-2 -38,-20" fill="var(--svg-plane-top)" stroke="var(--accent-bright)" strokeWidth="1.4" />
        <rect x="-14" y="-50" width="28" height="20" rx="6" fill="var(--svg-node)" stroke="var(--accent-bright)" strokeWidth="1.4" />
        <circle cx="-5" cy="-40" r="2.2" fill="var(--accent-bright)" />
        <circle cx="5" cy="-40" r="2.2" fill="var(--accent-bright)" />
      </g>
    </svg>
  );
}

export function ExperienceSection({
  experience,
  onOpenProject,
  onExploreTab,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative overflow-hidden scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-16 lg:py-20"
    >
      <MoonOrb
        idSuffix="exp"
        className="absolute -right-14 top-6 h-44 w-44 opacity-50 sm:h-52 sm:w-52 lg:right-6"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Career Timeline
          </p>
          <div className="mt-1.5 flex items-center gap-4">
            <h2 className="shrink-0 font-serif-display text-3xl font-medium tracking-tight text-[var(--text)] sm:text-[2.35rem]">
              Experience
            </h2>
            <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Production AI backend and conversational RAG engineering across enterprise teams and
            shipped solo applications.
          </p>
        </div>

        <ol className="relative mt-10 ml-2 border-l border-[var(--border-strong)] pl-7 sm:ml-3 sm:pl-9 divide-y divide-[var(--border)]">
          {experience.map((item) => (
            <li key={item.id} className="relative py-7 first:pt-2 last:pb-2">
              {/* Hollow glowing timeline node matching Mockup 4 */}
              <span
                aria-hidden="true"
                className="absolute -left-[35px] sm:-left-[43px] top-8 first:top-3 h-3.5 w-3.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
              />

              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <h3 className="font-serif-display text-2xl font-medium tracking-tight text-[var(--text)] sm:text-[1.65rem]">
                    {item.company}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    <span className="text-[var(--accent)]">{item.role}</span>
                    <span className="mx-2 text-[var(--border-strong)]">|</span>
                    {item.period}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((line, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)] opacity-75"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onExploreTab(item.exploreTab)}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)] cursor-pointer"
                    >
                      {item.exploreLabel}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.projectIds.map((pid) => (
                        <button
                          key={pid}
                          type="button"
                          onClick={(e) => onOpenProject(pid, e.currentTarget)}
                          className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
                        >
                          {pid}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <RoleIllustration id={item.id} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
