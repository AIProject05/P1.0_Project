import { useState } from 'react';
import {
  ArrowRight,
  Database,
  FileText,
  Layers,
  MessageSquareText,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import type { PipelinePart, ProjectItem } from '../types/portfolio';

interface MitekPipelineMapProps {
  projects: ProjectItem[];
  onOpenProject: (projectId: string, trigger?: HTMLElement | null) => void;
}

const RELATED_PARTS: Record<PipelinePart, PipelinePart[]> = {
  A: ['D', 'G'],
  B: ['C', 'D', 'E', 'F', 'G'],
  C: ['B', 'F', 'G'],
  D: ['A', 'B', 'G'],
  E: ['B', 'G'],
  F: ['B', 'C', 'G'],
  G: ['A', 'B', 'C', 'D', 'E', 'F'],
};

const PART_FLOW_HINT: Record<PipelinePart, string> = {
  A: 'Offline ingestion & OCR → feeds vector, lexical, visual & graph indexes used by D',
  B: 'Online request orchestrator → calls C, D, E → commits outbox event to F',
  C: 'Memory-read path → supplies scoped state, summary & facts to B (refreshed by F)',
  D: 'Adaptive retrieval path → searches indexes from A → returns cited evidence to B',
  E: 'Controlled action path → runs approved MCP/API calls → returns normalized context to B',
  F: 'Async memory-write path → consumes outbox events from B → persists facts for C',
  G: 'Cross-cutting foundation → auth/ACLs, budgets, caches, retries & traces across A–F',
};

const PART_ICON: Record<PipelinePart, typeof FileText> = {
  A: FileText,
  B: MessageSquareText,
  C: Layers,
  D: Search,
  E: Wrench,
  F: Database,
  G: ShieldCheck,
};

const ORDERED_PARTS: PipelinePart[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

export function MitekPipelineMap({ projects, onOpenProject }: MitekPipelineMapProps) {
  const [hoveredPart, setHoveredPart] = useState<PipelinePart | null>(null);

  const byPart = new Map<PipelinePart, ProjectItem>();
  for (const p of projects) {
    if (p.pipelinePart) byPart.set(p.pipelinePart, p);
  }

  const isHighlighted = (part: PipelinePart) => {
    if (!hoveredPart) return false;
    return hoveredPart === part || RELATED_PARTS[hoveredPart].includes(part);
  };

  const isDimmed = (part: PipelinePart) => {
    if (!hoveredPart) return false;
    return !isHighlighted(part);
  };

  const renderNode = (part: PipelinePart, className = '') => {
    const project = byPart.get(part);
    if (!project) return null;
    const Icon = PART_ICON[part];
    const active = hoveredPart === part;
    const connected = isHighlighted(part) && !active;
    const dimmed = isDimmed(part);

    return (
      <button
        key={part}
        type="button"
        onClick={(e) => onOpenProject(project.id, e.currentTarget)}
        onMouseEnter={() => setHoveredPart(part)}
        onMouseLeave={() => setHoveredPart(null)}
        onFocus={() => setHoveredPart(part)}
        onBlur={() => setHoveredPart(null)}
        className={`group flex flex-col items-center justify-center rounded-xl border px-3 py-3.5 text-center transition-all cursor-pointer ${
          active
            ? 'border-[var(--accent)] bg-[var(--accent-soft)] node-glow'
            : connected
              ? 'border-[var(--accent-border)] bg-[var(--bg-elevated)]'
              : 'border-[var(--border)] bg-[var(--bg-elevated)]/90 hover:border-[var(--accent-border)]'
        } ${dimmed ? 'opacity-45' : 'opacity-100'} ${className}`}
      >
        <Icon className="h-5 w-5 stroke-[1.5] text-[var(--accent)] mb-2" aria-hidden="true" />
        <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--text)] leading-snug">
          <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-[10px] text-[var(--accent)]">
            {part}
          </span>
          <span>{project.shortTitle ?? project.title}</span>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-7">
      {/* Architecture Diagram matching Mockup 5 */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--svg-bg)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <p className="text-sm text-[var(--text-secondary)]">
            {hoveredPart
              ? PART_FLOW_HINT[hoveredPart]
              : 'Hover a module to inspect connections, or click any block to read its full case study.'}
          </p>
          <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
            Parts A–G · Mar–Sep 2026
          </span>
        </div>

        {/* Diagram layout */}
        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            {/* A: Ingestion & Indexing */}
            <div className="lg:col-span-3 flex items-center gap-3">
              {renderNode('A', 'flex-1 min-h-[104px]')}
              <span className="hidden lg:inline text-[var(--accent)] font-mono text-sm" aria-hidden="true">
                →
              </span>
            </div>

            {/* Center hub: Knowledge Index + B + [C, D, E] */}
            <div className="lg:col-span-6 space-y-3">
              {renderNode('B', 'w-full')}
              <div className="flex items-center justify-center font-mono text-[10.5px] text-[var(--text-muted)]" aria-hidden="true">
                ↕ read scope · search evidence · run tools ↕
              </div>
              <div className="rounded-2xl border border-dashed border-[var(--orbit-line)] p-2.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {renderNode('C', 'min-h-[96px]')}
                  {renderNode('D', 'min-h-[96px]')}
                  {renderNode('E', 'min-h-[96px]')}
                </div>
              </div>
            </div>

            {/* F: Async Memory Write */}
            <div className="lg:col-span-3 flex items-center gap-3">
              <span className="hidden lg:inline text-[var(--accent)] font-mono text-sm" aria-hidden="true">
                →
              </span>
              {renderNode('F', 'flex-1 min-h-[104px]')}
            </div>
          </div>

          {/* G: Reliability & Controls spanning underneath */}
          <div className="rounded-full border border-dashed border-[var(--orbit-line)] p-1.5">
            {renderNode('G', 'w-full rounded-full py-2.5')}
          </div>
        </div>
      </div>

      {/* Clean Pipeline Modules Index List (matching Mockup 5) */}
      <div>
        <div className="flex items-center gap-4">
          <h3 className="shrink-0 font-serif-display text-2xl font-medium text-[var(--text)]">
            Pipeline Modules
          </h3>
          <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
        </div>

        <ul className="mt-4 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/80">
          {ORDERED_PARTS.map((part) => {
            const project = byPart.get(part);
            if (!project) return null;
            return (
              <li key={part}>
                <button
                  type="button"
                  onClick={(e) => onOpenProject(project.id, e.currentTarget)}
                  onMouseEnter={() => setHoveredPart(part)}
                  onMouseLeave={() => setHoveredPart(null)}
                  className="group flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[var(--accent-soft)]/50 cursor-pointer"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs font-semibold text-[var(--accent)]">
                    {part}
                  </span>
                  <span className="w-44 shrink-0 text-sm font-semibold text-[var(--text)] sm:w-52">
                    {project.shortTitle ?? project.title}
                  </span>
                  <span className="hidden sm:block h-4 w-px bg-[var(--border)]" aria-hidden="true" />
                  <span className="hidden sm:block flex-1 truncate text-xs text-[var(--text-secondary)]">
                    {project.summary}
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
