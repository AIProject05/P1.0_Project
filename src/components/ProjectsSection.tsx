import { useMemo } from 'react';
import {
  ArrowRight,
  Bot,
  Box,
  Database,
  Image as ImageIcon,
  Layers,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import type { FilterTabId, ProjectItem, TopicTag } from '../types/portfolio';
import { EnterpriseSummaryCards } from './EnterpriseSummaryCards';
import { MitekPipelineMap } from './MitekPipelineMap';
import { CompactProjectCard, FlagshipProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  topics: TopicTag[];
  activeTab: FilterTabId;
  activeTopics: TopicTag[];
  searchQuery: string;
  onTabChange: (tab: FilterTabId) => void;
  onToggleTopic: (topic: TopicTag) => void;
  onSearchChange: (q: string) => void;
  onResetFilters: () => void;
  onOpenProject: (projectId: string, trigger?: HTMLElement | null) => void;
}

const TABS: Array<{ id: FilterTabId; label: string; count: number }> = [
  { id: 'featured', label: 'Featured (4)', count: 4 },
  { id: 'all', label: 'All (17)', count: 17 },
  { id: 'mitek', label: 'MiTek RAG (7)', count: 7 },
  { id: 'fpt', label: 'FPT Retail (5)', count: 5 },
  { id: 'applied', label: 'Applied AI (1)', count: 1 },
];

function TopicIcon({ topic }: { topic: TopicTag }) {
  const lower = topic.toLowerCase();
  if (lower.includes('rag')) return <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />;
  if (lower.includes('mem')) return <Database className="h-3 w-3 shrink-0" aria-hidden="true" />;
  if (lower.includes('agent') || lower.includes('mcp'))
    return <Bot className="h-3 w-3 shrink-0" aria-hidden="true" />;
  if (lower.includes('search') || lower.includes('retrieval'))
    return <Search className="h-3 w-3 shrink-0" aria-hidden="true" />;
  if (lower.includes('ocr') || lower.includes('vision'))
    return <ImageIcon className="h-3 w-3 shrink-0" aria-hidden="true" />;
  return <Box className="h-3 w-3 shrink-0" aria-hidden="true" />;
}

function matchesQuery(project: ProjectItem, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    project.id,
    project.code ?? '',
    project.title,
    project.company,
    project.groupLabel,
    project.ownership,
    project.summary,
    project.objective,
    project.results,
    project.validationBadge ?? '',
    ...project.badges,
    ...project.topics,
    ...project.tech,
    ...project.contributions.map((c) => `${c.title} ${c.detail}`),
  ]
    .join(' ')
    .toLowerCase();
  return q
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export function ProjectsSection({
  projects,
  topics,
  activeTab,
  activeTopics,
  searchQuery,
  onTabChange,
  onToggleTopic,
  onSearchChange,
  onResetFilters,
  onOpenProject,
}: ProjectsSectionProps) {
  const hasSecondaryFilter = activeTopics.length > 0 || searchQuery.trim().length > 0;
  const effectiveScope: FilterTabId =
    activeTab === 'featured' && hasSecondaryFilter ? 'all' : activeTab;

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (effectiveScope === 'featured' && !p.featured) return false;
      if (effectiveScope === 'mitek' && p.group !== 'mitek') return false;
      if (effectiveScope === 'fpt' && p.group !== 'fpt') return false;
      if (effectiveScope === 'applied' && p.group !== 'applied') return false;
      if (activeTopics.length > 0 && !activeTopics.every((t) => p.topics.includes(t))) {
        return false;
      }
      if (!matchesQuery(p, searchQuery)) return false;
      return true;
    });
  }, [projects, effectiveScope, activeTopics, searchQuery]);

  const mitekProjects = useMemo(
    () => projects.filter((p) => p.group === 'mitek'),
    [projects],
  );

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TABS.length - 1;
    else return;
    e.preventDefault();
    onTabChange(TABS[nextIdx].id);
    const btn = document.getElementById(`project-tab-${TABS[nextIdx].id}`);
    btn?.focus();
  };

  return (
    <section
      id="highlights"
      className="scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Moonlit Atlas section heading with extending hairline rule */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
            {effectiveScope === 'featured' ? 'Featured Projects' : 'Project Explorer'}
          </p>
          <div className="mt-1.5 flex items-center gap-4">
            <h2 className="shrink-0 font-serif-display text-3xl font-medium tracking-tight text-[var(--text)] sm:text-[2.35rem]">
              {effectiveScope === 'featured'
                ? 'Featured Projects'
                : effectiveScope === 'mitek'
                  ? 'MiTek RAG Pipeline'
                  : effectiveScope === 'fpt'
                    ? 'FPT Retail AI Backend'
                    : effectiveScope === 'applied'
                      ? 'Applied AI'
                      : 'Projects'}
            </h2>
            <span className="hidden sm:block h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
            {effectiveScope === 'featured' ? (
              <button
                type="button"
                onClick={() => onTabChange('all')}
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)] cursor-pointer"
              >
                View All Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            ) : (
              <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                Showing {filteredProjects.length} of {projects.length}
              </span>
            )}
          </div>
        </div>

        {/* Featured 4-up / 2×2 grid shown above explorer controls when on Featured */}
        {effectiveScope === 'featured' && (
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProjects.map((project) => (
              <FlagshipProjectCard key={project.id} project={project} onOpen={onOpenProject} />
            ))}
          </div>
        )}

        {/* Interactive Explorer Controls (pill tabs + search + icon topic chips) */}
        <div
          id="projects"
          className={`scroll-mt-20 space-y-4 ${effectiveScope === 'featured' ? 'mt-12 pt-8 border-t border-[var(--border)]' : 'mt-7'}`}
        >
          {/* Primary Group Pill Tabs */}
          <div
            role="tablist"
            aria-label="Project groups"
            className="flex flex-wrap items-center justify-between gap-2 pb-1"
          >
            <div className="flex flex-wrap items-center gap-2">
              {TABS.map((tab, idx) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`project-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="projects-tabpanel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => onTabChange(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap sm:text-[13px] ${
                      isSelected
                        ? 'border-[var(--accent-pill)] bg-[var(--accent-pill)] text-[var(--accent-pill-ink)]'
                        : 'border-[var(--border)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            {effectiveScope === 'featured' && (
              <span className="font-mono text-xs text-[var(--text-muted)]">
                Browse all {projects.length} documented projects
              </span>
            )}
          </div>

          {/* Search Bar */}
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search projects, stack, ID..."
              aria-label="Search across all 17 projects"
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 pl-11 pr-10 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-border)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Topic filter chips with icons */}
          <div className="flex flex-wrap items-center gap-2">
            {topics.map((topic) => {
              const active = activeTopics.includes(topic);
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onToggleTopic(topic)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  <TopicIcon topic={topic} />
                  {topic}
                </button>
              );
            })}

            {hasSecondaryFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>

          {activeTab === 'featured' && hasSecondaryFilter && (
            <p className="font-mono text-[11px] text-[var(--accent)]">
              Searching across all 17 projects matching your active filters.
            </p>
          )}
        </div>

        {/* Active Tab Panel */}
        <div id="projects-tabpanel" role="tabpanel" className="mt-6 sm:mt-8">
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-12 text-center">
              <p className="font-serif-display text-lg font-medium text-[var(--text)]">
                No projects match your current filters.
              </p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                Try clearing one of the topic tags or searching a broader term like RAG, FastAPI,
                Redis, or Docker.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters
              </button>
            </div>
          ) : effectiveScope === 'featured' ? (
            <EnterpriseSummaryCards
              onSelectTab={(tab) => {
                onTabChange(tab);
                document.getElementById('projects')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
              onOpenProject={onOpenProject}
            />
          ) : effectiveScope === 'mitek' ? (
            <div className="space-y-8">
              {!hasSecondaryFilter && (
                <MitekPipelineMap projects={mitekProjects} onOpenProject={onOpenProject} />
              )}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <CompactProjectCard
                    key={project.id}
                    project={project}
                    onOpen={onOpenProject}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <CompactProjectCard
                  key={project.id}
                  project={project}
                  onOpen={onOpenProject}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
