import { useMemo } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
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

const TABS: Array<{ id: FilterTabId; label: string; count: number; shortLabel: string }> = [
  { id: 'featured', label: 'Featured (4)', shortLabel: 'Featured', count: 4 },
  { id: 'all', label: 'All (17)', shortLabel: 'All', count: 17 },
  { id: 'mitek', label: 'MiTek RAG Pipeline (7)', shortLabel: 'MiTek RAG', count: 7 },
  { id: 'fpt', label: 'FPT Retail AI Backend (5)', shortLabel: 'FPT Retail', count: 5 },
  { id: 'applied', label: 'Applied AI (1)', shortLabel: 'Applied AI', count: 1 },
];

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
  // When user filters by keyword or topic while on Featured, automatically search all 17 projects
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
        {/* Section header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              Selected Work &amp; Complete Index
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Featured Highlights &amp; 17-Project Explorer
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Start with the 4 shipped independent apps and enterprise summaries below—or switch
              tabs, filter by topic, and search across all 17 documented projects.
            </p>
          </div>

          <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
            Showing {filteredProjects.length} of {projects.length}
          </span>
        </div>

        {/* Interactive Explorer Controls */}
        <div
          id="projects"
          className="scroll-mt-20 mt-8 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 sm:p-4"
        >
          {/* Primary Group Tabs */}
          <div
            role="tablist"
            aria-label="Project groups"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 thin-scroll"
          >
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
                  className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap sm:text-[13px] ${
                    isSelected
                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search input + Topic chips */}
          <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {topics.map((topic) => {
                const active = activeTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleTopic(topic)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}

              {hasSecondaryFilter && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search stack, project, ID..."
                aria-label="Search across all 17 projects"
                className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] pl-9 pr-8 text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none sm:text-[13px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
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
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-12 text-center">
              <p className="text-sm font-semibold text-[var(--text)]">
                No projects match your current filters.
              </p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                Try clearing one of the topic tags or searching a broader term like RAG, FastAPI,
                Redis, or Docker.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters
              </button>
            </div>
          ) : effectiveScope === 'featured' ? (
            <>
              {/* Default 15-Second HR Scan: 2×2 Flagship Grid + 2 Enterprise Summary Cards */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredProjects.map((project) => (
                  <FlagshipProjectCard
                    key={project.id}
                    project={project}
                    onOpen={onOpenProject}
                  />
                ))}
              </div>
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
            </>
          ) : effectiveScope === 'mitek' ? (
            <div className="space-y-6">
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
