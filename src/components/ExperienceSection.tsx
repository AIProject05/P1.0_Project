import { ArrowRight, Briefcase, Code2 } from 'lucide-react';
import type { ExperienceItem, FilterTabId } from '../types/portfolio';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  onOpenProject: (projectId: string, trigger?: HTMLElement | null) => void;
  onExploreTab: (tab: FilterTabId) => void;
}

export function ExperienceSection({
  experience,
  onOpenProject,
  onExploreTab,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            Career Timeline
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Work Experience
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Production AI backend and conversational RAG engineering across enterprise teams and
            shipped solo applications. Select any project ID to inspect its architecture.
          </p>
        </div>

        <ol className="relative mt-10 space-y-6 border-l border-[var(--border)] pl-6 sm:pl-8">
          {experience.map((item) => (
            <li key={item.id} className="relative">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[33px] sm:-left-[41px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full border ${
                  item.type === 'work'
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                {item.type === 'work' ? (
                  <Briefcase className="h-3 w-3" />
                ) : (
                  <Code2 className="h-3 w-3" />
                )}
              </span>

              <div className="surface-card rounded-xl p-5 sm:p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                      {item.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--accent)]">
                      {item.role}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)] sm:pt-1">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((line, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                      Projects:
                    </span>
                    {item.projectIds.map((pid) => (
                      <button
                        key={pid}
                        type="button"
                        onClick={(e) => onOpenProject(pid, e.currentTarget)}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        {pid}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onExploreTab(item.exploreTab)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-80 cursor-pointer"
                  >
                    {item.exploreLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
