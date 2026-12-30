import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { InlineText } from './InlineText';
import { MediaPreview } from './MediaPreview';

interface FlagshipCardProps {
  project: ProjectItem;
  onOpen: (projectId: string, trigger?: HTMLElement | null) => void;
}

export function FlagshipProjectCard({ project, onOpen }: FlagshipCardProps) {
  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-2xl p-5">
      {/* Clickable schematic diagram / demo media */}
      <button
        type="button"
        onClick={(e) => onOpen(project.id, e.currentTarget)}
        aria-label={`Open case study for ${project.title}`}
        className="block w-full overflow-hidden rounded-xl border border-transparent text-left transition-colors cursor-pointer"
      >
        <MediaPreview project={project} className="border-none" />
      </button>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--accent)]">
            {project.id} / 17
          </span>
          {project.links?.liveUrl && (
            <a
              href={project.links.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              <ExternalLink className="h-3 w-3" />
              {project.links.liveLabel ?? 'Live'}
            </a>
          )}
        </div>

        <h3 className="mt-2 font-serif-display text-[1.35rem] font-medium leading-[1.22] tracking-tight text-[var(--text)]">
          <button
            type="button"
            onClick={(e) => onOpen(project.id, e.currentTarget)}
            className="text-left transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            {project.shortTitle ?? project.title}
          </button>
        </h3>

        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
          <InlineText text={project.summary} />
        </p>

        {/* Bottom action */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => onOpen(project.id, e.currentTarget)}
            className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            View Project
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>

          {project.code && (
            <span className="font-mono text-[10.5px] text-[var(--text-muted)]">{project.code}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function CompactProjectCard({ project, onOpen }: FlagshipCardProps) {
  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col rounded-2xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
            {project.id} / 17
          </span>
          {project.code && (
            <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              {project.code}
            </span>
          )}
        </div>

        {project.validationBadge && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--highlight-text)]">
            <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
            {project.validationBadge}
          </span>
        )}
      </div>

      <h3 className="mt-3 font-serif-display text-[1.28rem] font-medium leading-snug tracking-tight text-[var(--text)]">
        <button
          type="button"
          onClick={(e) => onOpen(project.id, e.currentTarget)}
          className="text-left transition-colors hover:text-[var(--accent)] cursor-pointer"
        >
          {project.title}
        </button>
      </h3>

      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
        {project.groupLabel} · {project.period}
      </p>

      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
        <InlineText text={project.summary} />
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]"
          >
            {tag}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span className="rounded-full border border-[var(--border)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
            +{project.tech.length - 4}
          </span>
        )}
      </div>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
          <button
            type="button"
            onClick={(e) => onOpen(project.id, e.currentTarget)}
            className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            View Case Study
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>

          {project.links?.liveUrl && (
            <a
              href={project.links.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <ExternalLink className="h-3 w-3" />
              {project.links.liveLabel ?? 'Live'}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
