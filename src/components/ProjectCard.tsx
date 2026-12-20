import { ArrowUpRight, CheckCircle2, ExternalLink, Lock } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { InlineText } from './InlineText';
import { MediaPreview } from './MediaPreview';

interface FlagshipCardProps {
  project: ProjectItem;
  onOpen: (projectId: string, trigger?: HTMLElement | null) => void;
}

export function FlagshipProjectCard({ project, onOpen }: FlagshipCardProps) {
  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-xl">
      {/* Clickable demo media / SVG preview */}
      <button
        type="button"
        onClick={(e) => onOpen(project.id, e.currentTarget)}
        aria-label={`Open case study for ${project.title}`}
        className="block w-full border-b border-[var(--border)] p-3 pb-3 text-left cursor-pointer"
      >
        <MediaPreview project={project} />
      </button>

      <div className="flex flex-1 flex-col p-5 pt-4">
        {/* Top meta row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">
              {project.id} / 17
            </span>
            <span className="rounded border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--highlight-text)]">
              {project.ownership}
            </span>
          </div>
          {project.code && (
            <span className="font-mono text-[11px] text-[var(--text-muted)]">{project.code}</span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--text)] leading-snug">
          <button
            type="button"
            onClick={(e) => onOpen(project.id, e.currentTarget)}
            className="text-left transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          <InlineText text={project.summary} />
        </p>

        {/* Honest scale/reliability badges */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-md border border-[var(--badge-ok-border)] bg-[var(--badge-ok-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--badge-ok-text)]"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]"
            >
              {tag}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        {/* Footer actions */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={(e) => onOpen(project.id, e.currentTarget)}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80 cursor-pointer"
            >
              Read Case Study
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {project.links?.liveUrl && (
              <a
                href={project.links.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {project.links.liveLabel ?? 'Live'}
              </a>
            )}

            {project.links?.relatedUrl && (
              <a
                href={project.links.relatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {project.links.relatedLabel ?? 'Output'}
              </a>
            )}
          </div>

          {!project.links?.liveUrl && !project.links?.repoUrl && (
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">{project.repoStatus}</span>
              <span className="xl:hidden">Private repo</span>
            </span>
          )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function CompactProjectCard({ project, onOpen }: FlagshipCardProps) {
  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col rounded-xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-[var(--accent)]">
            {project.id} / 17
          </span>
          {project.code && (
            <span className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]">
              {project.code}
            </span>
          )}
        </div>

        {project.validationBadge && (
          <span className="inline-flex items-center gap-1 rounded-md border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--highlight-text)]">
            <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
            {project.validationBadge}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-base font-bold tracking-tight text-[var(--text)] leading-snug">
        <button
          type="button"
          onClick={(e) => onOpen(project.id, e.currentTarget)}
          className="text-left transition-colors hover:text-[var(--accent)] cursor-pointer"
        >
          {project.title}
        </button>
      </h3>

      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
        {project.groupLabel} · {project.ownership}
      </p>

      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
        <InlineText text={project.summary} />
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]"
          >
            {tag}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
            +{project.tech.length - 4}
          </span>
        )}
      </div>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
        <button
          type="button"
          onClick={(e) => onOpen(project.id, e.currentTarget)}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80 cursor-pointer"
        >
          Read Case Study
          <ArrowUpRight className="h-4 w-4" />
        </button>

        {project.links?.liveUrl ? (
          <a
            href={project.links.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            <ExternalLink className="h-3 w-3" />
            {project.links.liveLabel ?? 'Live'}
          </a>
        ) : (
          <span className="font-mono text-[10.5px] text-[var(--text-muted)]">{project.period}</span>
        )}
        </div>
      </div>
    </article>
  );
}
