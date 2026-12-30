import type { CertificationItem, EducationItem } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

function EducationIcon({ idx }: { idx: number }) {
  if (idx === 0) {
    return (
      <svg viewBox="0 0 110 76" className="hidden sm:block h-16 w-24 shrink-0" fill="none" aria-hidden="true">
        <polygon points="55,14 96,34 55,54 14,34" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.2" />
        <path d="M24 38 C36 32, 45 18, 55 18 C65 18, 74 32, 86 38" stroke="var(--accent-bright)" strokeWidth="1.5" fill="var(--svg-plane-top)" />
        <path d="M32 42 C42 36, 48 24, 55 24 C62 24, 68 36, 78 42" stroke="var(--accent)" strokeWidth="1.1" opacity="0.7" />
      </svg>
    );
  }
  if (idx === 1) {
    return (
      <svg viewBox="0 0 110 76" className="hidden sm:block h-16 w-24 shrink-0" fill="none" aria-hidden="true">
        <polygon points="55,24 94,42 55,60 16,42" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.2" />
        <polygon points="55,12 94,30 55,48 16,30" fill="var(--svg-plane-top)" stroke="var(--accent)" strokeWidth="1.3" />
        <circle cx="42" cy="30" r="3" fill="var(--accent-bright)" />
        <circle cx="68" cy="24" r="3" fill="var(--accent-bright)" />
        <circle cx="60" cy="38" r="3" fill="var(--accent-bright)" />
        <path d="M42 30 L68 24 L60 38 Z" stroke="var(--accent)" strokeWidth="1" opacity="0.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 76" className="hidden sm:block h-16 w-24 shrink-0" fill="none" aria-hidden="true">
      <polygon points="55,26 92,44 55,62 18,44" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.2" />
      <polygon points="55,14 92,32 55,50 18,32" fill="var(--svg-plane-top)" stroke="var(--accent)" strokeWidth="1.3" />
      <circle cx="55" cy="32" r="9" stroke="var(--accent-bright)" strokeWidth="1.4" fill="none" />
      <circle cx="55" cy="32" r="3.2" fill="var(--accent-bright)" />
    </svg>
  );
}

function getLanguageProgress(level: string): number {
  const upper = level.toUpperCase();
  if (upper.includes('C2') || upper.includes('N1')) return 95;
  if (upper.includes('C1') || upper.includes('N2')) return 82;
  if (upper.includes('B2') || upper.includes('N3')) return 68;
  if (upper.includes('B1') || upper.includes('N4')) return 52;
  return 60;
}

export function EducationSection({ education, certifications }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Education Heading */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Academic Background
          </p>
          <div className="mt-1.5 flex items-center gap-4">
            <h2 className="shrink-0 font-serif-display text-3xl font-medium tracking-tight text-[var(--text)] sm:text-[2.35rem]">
              Education
            </h2>
            <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
          </div>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Academic background and formal AI training focused on building strong foundations in AI,
            machine learning, and automation.
          </p>
        </div>

        {/* Vertical Timeline */}
        <ol className="relative mt-9 ml-2 border-l border-[var(--border-strong)] pl-7 sm:ml-3 sm:pl-9 divide-y divide-[var(--border)]">
          {education.map((edu, idx) => (
            <li key={edu.id} className="relative py-6 first:pt-2 last:pb-2">
              <span
                aria-hidden="true"
                className="absolute -left-[35px] sm:-left-[43px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
              />
              <div className="flex items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <h3 className="font-serif-display text-2xl font-medium tracking-tight text-[var(--text)]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    <span className="text-[var(--accent)]">{edu.degree}</span>
                    <span className="mx-2 text-[var(--border-strong)]">|</span>
                    {edu.period}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {edu.detail}
                  </p>
                </div>
                <EducationIcon idx={idx} />
              </div>
            </li>
          ))}
        </ol>

        {/* Languages Bar Section (matching Mockup 4) */}
        <div className="mt-14">
          <div className="flex items-center gap-4">
            <h2 className="shrink-0 font-serif-display text-3xl font-medium tracking-tight text-[var(--text)] sm:text-[2.1rem]">
              Languages
            </h2>
            <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Languages used for engineering collaboration, technical reading, and continual learning.
          </p>

          <div className="mt-5 space-y-3">
            {certifications.map((cert) => {
              const pct = getLanguageProgress(cert.level);
              const glyph = cert.name.toLowerCase().includes('japanese') ? 'あ' : 'A文';
              return (
                <div
                  key={cert.name}
                  className="surface-card flex flex-col gap-3 rounded-xl px-5 py-3.5 sm:flex-row sm:items-center sm:gap-5"
                >
                  <div className="flex items-center gap-4 sm:w-64 shrink-0">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-xs font-semibold text-[var(--text)]"
                    >
                      {glyph}
                    </span>
                    <span className="text-sm font-semibold text-[var(--text)]">{cert.name}</span>
                    <span className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium text-[var(--accent)]">
                      {cert.level}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="h-2.5 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--accent)]/75 to-[var(--accent-pill)] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
