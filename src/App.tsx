import { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO, getProjectById } from './data/portfolio';
import type { FilterTabId, TopicTag } from './types/portfolio';
import { hasPublicAsset, triggerFileDownload } from './utils/assets';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ContactFooter } from './components/ContactFooter';
import { CvNoticeModal } from './components/CvNoticeModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

function parseProjectIdFromHash(hash: string): string | null {
  const match = hash.match(/^#project-(\d{2})$/);
  if (!match) return null;
  const candidate = match[1];
  return getProjectById(candidate) ? candidate : null;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<FilterTabId>('featured');
  const [activeTopics, setActiveTopics] = useState<TopicTag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    typeof window !== 'undefined' ? parseProjectIdFromHash(window.location.hash) : null,
  );
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Sync drawer state with browser hash navigation (#project-01 .. #project-17)
  useEffect(() => {
    const onHashChange = () => {
      setActiveProjectId(parseProjectIdFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openProject = useCallback((projectId: string, trigger?: HTMLElement | null) => {
    if (trigger) lastTriggerRef.current = trigger;
    setActiveProjectId(projectId);
    const targetHash = `#project-${projectId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  const selectProjectInDrawer = useCallback((projectId: string) => {
    setActiveProjectId(projectId);
    const targetHash = `#project-${projectId}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, []);

  const closeProject = useCallback(() => {
    setActiveProjectId(null);
    if (parseProjectIdFromHash(window.location.hash)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handleToggleTopic = useCallback((topic: TopicTag) => {
    setActiveTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveTopics([]);
    setSearchQuery('');
  }, []);

  const handleExploreTab = useCallback((tab: FilterTabId) => {
    setActiveTab(tab);
    setActiveTopics([]);
    setSearchQuery('');
    requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleNavigateHighlights = useCallback(() => {
    setActiveTab('featured');
    setActiveTopics([]);
    setSearchQuery('');
    requestAnimationFrame(() => {
      document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleNavigateAllProjects = useCallback(() => {
    setActiveTab('all');
    requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleDownloadCv = useCallback(() => {
    const { shortCvUrl, shortCvFilename } = PORTFOLIO.profile;
    if (hasPublicAsset(shortCvUrl)) {
      triggerFileDownload(shortCvUrl, shortCvFilename);
    } else {
      setCvModalOpen(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <Header
        profile={PORTFOLIO.profile}
        onDownloadCv={handleDownloadCv}
        onNavigateHighlights={handleNavigateHighlights}
        onNavigateAllProjects={handleNavigateAllProjects}
      />

      <main id="main-content">
        <Hero
          profile={PORTFOLIO.profile}
          onViewFeatured={handleNavigateHighlights}
          onDownloadCv={handleDownloadCv}
        />

        <ProjectsSection
          projects={PORTFOLIO.projects}
          topics={PORTFOLIO.topics}
          activeTab={activeTab}
          activeTopics={activeTopics}
          searchQuery={searchQuery}
          onTabChange={setActiveTab}
          onToggleTopic={handleToggleTopic}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
          onOpenProject={openProject}
        />

        <ExperienceSection
          experience={PORTFOLIO.experience}
          onOpenProject={openProject}
          onExploreTab={handleExploreTab}
        />

        <SkillsSection skills={PORTFOLIO.skills} />

        <EducationSection
          education={PORTFOLIO.education}
          certifications={PORTFOLIO.certifications}
        />
      </main>

      <ContactFooter profile={PORTFOLIO.profile} onDownloadCv={handleDownloadCv} />

      <CaseStudyDrawer
        projects={PORTFOLIO.projects}
        activeProjectId={activeProjectId}
        email={PORTFOLIO.profile.email}
        onClose={closeProject}
        onSelectProject={selectProjectInDrawer}
      />

      <CvNoticeModal
        open={cvModalOpen}
        profile={PORTFOLIO.profile}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
