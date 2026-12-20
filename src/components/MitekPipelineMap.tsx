import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
        className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
          active
            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
            : connected
              ? 'border-[var(--accent-border)] bg-[var(--bg-elevated)]'
              : 'border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent-border)]'
        } ${dimmed ? 'opacity-50' : 'opacity-100'} ${className}`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold">
              <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[var(--accent)] border border-[var(--accent-border)]">
                Part {part}
              </span>
              <span className="text-[var(--text-muted)]">{project.id}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
          </div>
          <div className="mt-2.5 text-sm font-bold text-[var(--text)] leading-snug">
            {project.shortTitle ?? project.title}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2">
            {project.badges.join(' · ')}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--svg-bg)] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
            MiTek Vietnam · 7-Module Pipeline Architecture
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {hoveredPart
              ? PART_FLOW_HINT[hoveredPart]
              : 'Hover a module to inspect connections, or click any block to read its full case study.'}
          </p>
        </div>
        <span className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
          Parts A–G · Mar–Sep 2026
        </span>
      </div>

      {/* Layered architectural grid */}
      <div className="mt-5 space-y-4">
        {/* Offline lane + Online turn hub */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* Offline lane: Part A */}
          <div className="lg:col-span-3 flex flex-col rounded-xl border border-dashed border-[var(--border-strong)] p-3">
            <span className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Offline Ingestion Path
            </span>
            {renderNode('A', 'flex-1')}
            <div className="mt-2 hidden lg:flex items-center justify-center font-mono text-[10.5px] text-[var(--accent)]">
              indexes → Part D
            </div>
          </div>

          {/* Online turn lane: B orchestrating C, D, E */}
          <div className="lg:col-span-6 flex flex-col rounded-xl border border-dashed border-[var(--accent-border)] p-3">
            <span className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              Online Turn Lifecycle (B → C · D · E)
            </span>
            {renderNode('B')}
            <div className="my-1.5 flex items-center justify-center gap-2 font-mono text-[10px] text-[var(--text-muted)]" aria-hidden="true">
              <span>↓ read scope</span>
              <span>·</span>
              <span>↓ search evidence</span>
              <span>·</span>
              <span>↓ run tools</span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 flex-1">
              {renderNode('C')}
              {renderNode('D')}
              {renderNode('E')}
            </div>
          </div>

          {/* Async write lane: Part F */}
          <div className="lg:col-span-3 flex flex-col rounded-xl border border-dashed border-[var(--border-strong)] p-3">
            <span className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Async Outbox Worker
            </span>
            {renderNode('F', 'flex-1')}
            <div className="mt-2 hidden lg:flex items-center justify-center font-mono text-[10.5px] text-[var(--accent)]">
              B outbox → F → refresh C
            </div>
          </div>
        </div>

        {/* Cross-cutting production controls foundation: Part G */}
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Shared Cross-Cutting Foundation (Applies Across Parts A–F)
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              Auth · ACLs · Caching · Budgets · Retries · Trace IDs · Retention
            </span>
          </div>
          {renderNode('G')}
        </div>
      </div>
    </div>
  );
}
