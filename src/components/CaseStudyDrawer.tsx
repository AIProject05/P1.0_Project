import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  Mail,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { InlineText } from './InlineText';
import { MediaPreview } from './MediaPreview';
import { MoonOrb } from './MoonlitArtwork';
import { SystemWorkflowDiagram } from './WorkflowPreview';

interface CaseStudyDrawerProps {
  projects: ProjectItem[];
  activeProjectId: string | null;
  email: string;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

type DrawerTab = 'overview' | 'architecture' | 'details';

export function CaseStudyDrawer({
  projects,
  activeProjectId,
  email,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('overview');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentIndex = activeProjectId
    ? projects.findIndex((p) => p.id === activeProjectId)
    : -1;
  const project = currentIndex >= 0 ? projects[currentIndex] : null;
  const prevProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null;

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (inInput) return;

      if (e.key === 'ArrowLeft' && prevProject) {
        e.preventDefault();
        onSelectProject(prevProject.id);
      } else if (e.key === 'ArrowRight' && nextProject) {
        e.preventDefault();
        onSelectProject(nextProject.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  useEffect(() => {
    if (!project) return;
    setDrawerTab('overview');
    scrollRef.current?.scrollTo({ top: 0 });
    closeButtonRef.current?.focus();
  }, [project?.id]);

  if (!project || !prevProject || !nextProject) return null;

  const tabs: Array<{ id: DrawerTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'details', label: 'Details' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        className="drawer-backdrop fixed inset-0 bg-[#020813]/72 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel matching Mockup 6 */}
      <div className="drawer-panel relative z-10 flex h-full w-full max-w-4xl flex-col overflow-hidden border-l border-[var(--border-strong)] bg-[var(--bg)] shadow-[var(--shadow-elevated)]">
        {/* Scrollable area including atmospheric header */}
        <div ref={scrollRef} className="thin-scroll relative flex-1 overflow-y-auto">
          {/* Header with peeking Moon orb */}
          <div className="relative overflow-hidden border-b border-[var(--border)] px-5 pb-5 pt-5 sm:px-8 sm:pt-6">
            <MoonOrb
              idSuffix="drawer"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 opacity-60 sm:h-52 sm:w-52"
            />

            {/* Top controls row */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                  {project.id} / {String(projects.length).padStart(2, '0')}
                </span>
                {project.code && (
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]">
                    {project.code}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject.id)}
                  aria-label={`Previous project ${prevProject.id}`}
                  title={`Previous: ${prevProject.id} — ${prevProject.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject.id)}
                  aria-label={`Next project ${nextProject.id}`}
                  title={`Next: ${nextProject.id} — ${nextProject.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <span className="h-5 w-px bg-[var(--border)]" aria-hidden="true" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Editorial serif title */}
            <div className="relative z-10 mt-4 max-w-2xl">
              <h2
                id="case-study-title"
                className="font-serif-display text-3xl font-medium leading-[1.12] tracking-tight text-[var(--text)] sm:text-[2.25rem]"
              >
                {project.title}
              </h2>
              <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
                {project.company} · {project.ownership} · {project.period}
              </p>
            </div>

            {/* Drawer pill tabs (Overview / Architecture / Details) */}
            <div className="relative z-10 mt-5 flex items-center gap-2 border-t border-[var(--border)]/70 pt-4">
              {tabs.map((t) => {
                const active = drawerTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDrawerTab(t.id)}
                    className={`rounded-full px-4 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-pill)] text-[var(--accent-pill-ink)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}

              {project.validationBadge && (
                <span className="ml-auto hidden sm:inline-flex items-center gap-1 rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--highlight-text)]">
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {project.validationBadge}
                </span>
              )}
            </div>
          </div>

          {/* Drawer Body */}
          <div className="px-5 py-6 sm:px-8 sm:py-7 space-y-7">
            {drawerTab === 'overview' && (
              <>
                {/* 3-step System Workflow Diagram */}
                <SystemWorkflowDiagram project={project} />

                {/* Two-column editorial layout matching Mockup 6 */}
                <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-8">
                  {/* Left column: Objective + Contributions */}
                  <div className="md:col-span-6 space-y-6 md:border-r md:border-[var(--border)] md:pr-7">
                    <div>
                      <h3 className="font-serif-display text-2xl font-medium text-[var(--text)] border-b border-[var(--border)] pb-2">
                        Objective
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        <InlineText text={project.objective} />
                      </p>
                    </div>

                    <div>
                      <h3 className="font-serif-display text-2xl font-medium text-[var(--text)] border-b border-[var(--border)] pb-2">
                        Contributions
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {project.contributions.map((item) => (
                          <li
                            key={item.title}
                            className="flex gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="font-semibold text-[var(--text)]">
                                {item.title}:
                              </strong>{' '}
                              <InlineText text={item.detail} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right column: Tradeoffs + Result + Technology */}
                  <div className="md:col-span-6 space-y-6">
                    {project.tradeoffs.length > 0 && (
                      <div>
                        <h3 className="font-serif-display text-2xl font-medium text-[var(--text)] border-b border-[var(--border)] pb-2">
                          Tradeoffs
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {project.tradeoffs.map((note, idx) => (
                            <li
                              key={idx}
                              className="flex gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                                aria-hidden="true"
                              />
                              <InlineText text={note} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <h3 className="font-serif-display text-2xl font-medium text-[var(--text)] border-b border-[var(--border)] pb-2">
                        Result
                      </h3>
                      <div className="mt-3 flex items-start gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)]/75 p-4">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-bright)]"
                          aria-hidden="true"
                        />
                        <p className="text-sm leading-relaxed text-[var(--text)]">
                          <InlineText text={project.results} />
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif-display text-2xl font-medium text-[var(--text)] border-b border-[var(--border)] pb-2">
                        Technology
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {drawerTab === 'architecture' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif-display text-2xl font-medium text-[var(--text)] mb-3">
                    System Preview
                  </h3>
                  <MediaPreview project={project} gallery />
                  {project.media.length === 0 && (
                    <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
                      Schematic architecture preview shown (no public demo video attached for this project).
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="font-serif-display text-2xl font-medium text-[var(--text)] mb-3">
                    End-to-End Flow
                  </h3>
                  <SystemWorkflowDiagram project={project} />
                </div>
              </div>
            )}

            {drawerTab === 'details' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-[var(--badge-ok-border)] bg-[var(--badge-ok-bg)] px-3 py-1 font-mono text-xs font-medium text-[var(--badge-ok-text)]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif-display text-2xl font-medium text-[var(--text)]">
                    Engineering Contributions
                  </h3>
                  <ul className="space-y-3">
                    {project.contributions.map((item) => (
                      <li
                        key={item.title}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                      >
                        <p className="text-sm font-semibold text-[var(--text)]">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                          <InlineText text={item.detail} />
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Links &amp; Code Access
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {project.links?.liveUrl && (
                      <a
                        href={project.links.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-pill)] px-4 py-2 text-xs font-semibold text-[var(--accent-pill-ink)] transition-opacity hover:opacity-90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Visit {project.links.liveLabel ?? 'Live Site'}
                      </a>
                    )}
                    {project.links?.relatedUrl && (
                      <a
                        href={project.links.relatedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {project.links.relatedLabel ?? 'Related Output'}
                      </a>
                    )}
                    {project.links?.repoUrl ? (
                      <a
                        href={project.links.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        View Repository
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                        <Lock className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                        {project.repoStatus}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Subtle lunar ridge footer inside drawer matching Mockup 6 */}
          <div className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-elevated)]/60 px-5 py-4 sm:px-8">
            <svg
              viewBox="0 0 900 44"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full opacity-35"
            >
              <path
                d="M0 32 L140 16 L280 28 L420 12 L590 26 L750 14 L900 28 V44 H0 Z"
                fill="var(--bg-subtle)"
              />
            </svg>
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.links?.liveUrl && (
                  <a
                    href={project.links.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {project.links.liveLabel ?? 'Live Demo'}
                  </a>
                )}
                {!project.links?.repoUrl && (
                  <a
                    href={`mailto:${email}?subject=${encodeURIComponent(
                      `Walkthrough request — Project ${project.id}: ${project.title}`,
                    )}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Request walkthrough
                  </a>
                )}
              </div>

              <span className="font-serif-display italic text-xs text-[var(--text-muted)]">
                {project.repoStatus}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
