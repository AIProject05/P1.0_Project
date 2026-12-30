import {
  Code2,
  Database,
  Layers,
  Network,
  Server,
  Settings,
} from 'lucide-react';
import type { SkillGroup } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillGroup[];
}

function getCategoryIcon(category: string) {
  const c = category.toLowerCase();
  if (c.includes('rag') || c.includes('retrieval') || c.includes('ai')) return Layers;
  if (c.includes('model') || c.includes('orchestration') || c.includes('agent')) return Network;
  if (c.includes('language') || c.includes('backend')) return Code2;
  if (c.includes('data') || c.includes('storage') || c.includes('vector')) return Database;
  if (c.includes('web') || c.includes('cloud') || c.includes('delivery')) return Server;
  return Settings;
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Technical Stack
          </p>
          <div className="mt-1.5 flex items-center gap-4">
            <h2 className="shrink-0 font-serif-display text-3xl font-medium tracking-tight text-[var(--text)] sm:text-[2.35rem]">
              Technical Skills
            </h2>
            <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Key technologies and tools used to design, build, and operate real-world AI systems.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = getCategoryIcon(group.category);
            return (
              <div key={group.id} className="surface-card rounded-2xl p-5">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-5 w-5 shrink-0 stroke-[1.5] text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="font-serif-display text-xl font-medium tracking-tight text-[var(--text)]">
                    {group.category}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
