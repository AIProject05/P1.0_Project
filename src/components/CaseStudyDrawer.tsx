import { useEffect, useRef } from 'react';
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
import { SystemWorkflowDiagram } from './WorkflowPreview';

interface CaseStudyDrawerProps {
  projects: ProjectItem[];
  activeProjectId: string | null;
  email: string;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

export function CaseStudyDrawer({
  projects,
  activeProjectId,
  email,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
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

  // Lock body scroll and manage keyboard shortcuts while drawer is open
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

  // Reset scroll to top & move focus cleanly whenever opening or switching projects
  useEffect(() => {
    if (!project) return;
    scrollRef.current?.scrollTo({ top: 0 });
    closeButtonRef.current?.focus();
  }, [project?.id]);

  if (!project || !prevProject || !nextProject) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        className="drawer-backdrop fixed inset-0 bg-black/65 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div className="drawer-panel relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-elevated)]">
        {/* Sticky drawer header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
              {project.id} / {String(projects.length).padStart(2, '0')}
            </span>
            <span className="truncate font-mono text-xs text-[var(--text-muted)]">
              {project.groupLabel}
            </span>
            {project.code && (
              <span className="hidden sm:inline rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]">
                {project.code}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              aria-label={`Previous project ${prevProject.id}`}
              title={`Previous: ${prevProject.id} — ${prevProject.title}`}
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              aria-label={`Next project ${nextProject.id}`}
              title={`Next: ${nextProject.id} — ${nextProject.title}`}
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div ref={scrollRef} className="thin-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-7 sm:py-7">
          {/* Title & Metadata */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="text-[var(--text-secondary)] font-medium">{project.company}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
              <span aria-hidden="true">·</span>
              <span className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--text-secondary)]">
                {project.ownership}
              </span>
            </div>

            <h2
              id="case-study-title"
              className="text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-[1.7rem] leading-tight"
            >
              {project.title}
            </h2>

            {/* Key verified impact / scale badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.validationBadge && (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--highlight-text)]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Recorded validation: {project.validationBadge}
                </span>
              )}
              {project.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Demo Media slot (MP4/GIF/Screenshots or SVG workflow preview fallback) */}
          <div className="mt-6">
            <MediaPreview project={project} gallery />
            {project.media.length === 0 && (
              <p className="mt-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                Architecture preview shown (no public demo video attached for this project).
              </p>
            )}
          </div>

          {/* Objective & Problem Statement */}
          <div className="mt-7 space-y-2.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Objective &amp; Problem Statement
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
              <InlineText text={project.objective} />
            </p>
          </div>

          {/* 3-Step Inline SVG System Workflow Diagram */}
          <div className="mt-7 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              System Workflow
            </h3>
            <SystemWorkflowDiagram project={project} />
          </div>

          {/* Engineering Contributions */}
          <div className="mt-7 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Engineering Contributions
            </h3>
            <ul className="space-y-3">
              {project.contributions.map((item) => (
                <li
                  key={item.title}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 sm:p-4"
                >
                  <p className="text-sm font-semibold text-[var(--text)]">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <InlineText text={item.detail} />
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Trade-offs */}
          {project.tradeoffs.length > 0 && (
            <div className="mt-7 space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Key Trade-offs &amp; Design Decisions
              </h3>
              <ul className="space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                {project.tradeoffs.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <InlineText text={note} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Results & Delivery */}
          <div className="mt-7 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              Results &amp; Delivery
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
              <InlineText text={project.results} />
            </p>
          </div>

          {/* Technologies & Methods */}
          <div className="mt-7 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Technologies &amp; Methods
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Links & Repo Access */}
          <div className="mt-7 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Links &amp; Code Access
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {project.links?.liveUrl && (
                <a
                  href={project.links.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  View Repository
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <Lock className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                  <span>{project.repoStatus}</span>
                </span>
              )}

              {!project.links?.repoUrl && (
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    `Walkthrough request — Project ${project.id}: ${project.title}`,
                  )}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-4 hover:decoration-[var(--accent)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Request walkthrough
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Prev / Next Footer Navigation across all 17 projects */}
        <div className="shrink-0 border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              className="group flex min-w-0 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-left transition-colors hover:border-[var(--accent-border)] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-[var(--text-muted)]">
                  Prev · {prevProject.id}
                </div>
                <div className="truncate text-xs font-semibold text-[var(--text)] max-w-[115px] sm:max-w-[210px]">
                  {prevProject.shortTitle ?? prevProject.title}
                </div>
              </div>
            </button>

            <span className="hidden md:inline font-mono text-[11px] text-[var(--text-muted)]">
              ← / → keys · Esc to close
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              className="group flex min-w-0 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-right transition-colors hover:border-[var(--accent-border)] cursor-pointer"
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-[var(--text-muted)]">
                  Next · {nextProject.id}
                </div>
                <div className="truncate text-xs font-semibold text-[var(--text)] max-w-[115px] sm:max-w-[210px]">
                  {nextProject.shortTitle ?? nextProject.title}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
