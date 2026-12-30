import { ArrowRight, CheckCircle2, Layers, Server } from 'lucide-react';
import type { FilterTabId } from '../types/portfolio';

interface EnterpriseSummaryCardsProps {
  onSelectTab: (tab: FilterTabId) => void;
  onOpenProject: (projectId: string, trigger?: HTMLElement | null) => void;
}

const MITEK_MINI_STEPS = [
  { id: '01', part: 'A', label: 'Ingest' },
  { id: '02', part: 'B', label: 'Runtime' },
  { id: '03', part: 'C', label: 'Mem Read' },
  { id: '04', part: 'D', label: 'RAG' },
  { id: '05', part: 'E', label: 'Tools' },
  { id: '06', part: 'F', label: 'Mem Write' },
  { id: '07', part: 'G', label: 'Controls' },
];

const FPT_VALIDATIONS = [
  { id: '13', label: 'Search API', score: '37/37 passed' },
  { id: '14', label: 'Async Crawler', score: '14/16 passed' },
  { id: '15', label: 'Multi-turn Bot', score: '19/20 passed' },
];

export function EnterpriseSummaryCards({
  onSelectTab,
  onOpenProject,
}: EnterpriseSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* MiTek Vietnam high-level platform card */}
      <div className="surface-card lg:col-span-7 flex flex-col justify-between rounded-2xl p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--text)]">
                MiTek Vietnam
              </span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Mar – Sep 2026 · Projects 01–07
            </span>
          </div>

          <h3 className="mt-3 font-serif-display text-2xl font-medium tracking-tight text-[var(--text)]">
            End-to-End Conversational AI / RAG Platform
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Seven connected modules covering incremental OCR ingestion, conversation runtime,
            scoped memory reads, adaptive hybrid RAG, permissioned agent/MCP tools, async outbox
            memory writes, and shared production controls.
          </p>

          {/* Compact interactive A–G strip */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {MITEK_MINI_STEPS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={(e) => onOpenProject(m.id, e.currentTarget)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
                title={`Open Project ${m.id} — Part ${m.part}: ${m.label}`}
              >
                <span className="font-semibold text-[var(--accent)]">{m.part}</span>
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Interactive architecture map
          </span>
          <button
            type="button"
            onClick={() => onSelectTab('mitek')}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            Explore all 7 MiTek modules
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* FPT Retail compact backend summary card */}
      <div className="surface-card lg:col-span-5 flex flex-col justify-between rounded-2xl p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text)]">
                <Server className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--text)]">
                FPT Retail
              </span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Mar 2025 – Mar 2026
            </span>
          </div>

          <h3 className="mt-3 font-serif-display text-2xl font-medium tracking-tight text-[var(--text)]">
            AI Backend Services (13–17)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Search API evaluation, async crawling, multi-turn chatbot planning, Hugging Face
            embeddings (Milvus + Elasticsearch), and second-stage reranking benchmarks.
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {FPT_VALIDATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => onOpenProject(item.id, e.currentTarget)}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[var(--highlight-text)] transition-opacity hover:opacity-85 cursor-pointer"
                title={`Open Project ${item.id}: ${item.label}`}
              >
                <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  {item.label}: {item.score}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            5 backend contributions
          </span>
          <button
            type="button"
            onClick={() => onSelectTab('fpt')}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            Explore all 5 FPT services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
