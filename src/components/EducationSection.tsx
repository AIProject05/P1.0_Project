import { Award, GraduationCap } from 'lucide-react';
import type { CertificationItem, EducationItem } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

export function EducationSection({ education, certifications }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            Academic Background
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education list */}
          <div className="lg:col-span-8 space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="surface-card rounded-xl p-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--accent)]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold tracking-tight text-[var(--text)]">
                        {edu.institution}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                        {edu.degree}
                      </p>
                    </div>
                  </div>
                  <span className="pl-11 font-mono text-xs text-[var(--text-muted)] sm:pl-0 sm:pt-1 shrink-0">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-3 pl-11 text-sm leading-relaxed text-[var(--text-muted)]">
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Language Certifications */}
          <div className="lg:col-span-4 space-y-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="surface-card rounded-xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[var(--text)]">{cert.name}</h3>
                  </div>
                  <span className="rounded-md border border-[var(--highlight-border)] bg-[var(--highlight-bg)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--highlight-text)]">
                    {cert.level}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cert.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
