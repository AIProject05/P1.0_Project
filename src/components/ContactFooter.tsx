import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

interface ContactFooterProps {
  profile: ProfileData;
  onDownloadCv: () => void;
}

export function ContactFooter({ profile, onDownloadCv }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback
      const input = document.createElement('input');
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                Get In Touch
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                Let’s talk about AI Engineering &amp; LLM Backend roles.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Based in {profile.location} ({profile.timezone}) — open to hybrid and remote
                opportunities. Happy to share private repository walkthroughs and system design
                notes on request.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy {profile.email}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </button>

                <span className="sr-only" aria-live="polite">
                  {copied ? `Email address ${profile.email} copied to clipboard.` : ''}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="truncate font-mono text-xs sm:text-[13px]">
                    {profile.email}
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
              </a>

              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="font-mono text-xs sm:text-[13px]">{profile.phone}</span>
                </span>
              </a>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>

                <a
                  href={profile.huggingfaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                >
                  <span className="font-semibold text-[var(--accent)]">HF</span>
                  Hugging Face
                </a>

                <a
                  href={profile.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {profile.shopLabel}
                </a>

                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.role} · {profile.location}
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono">React · TypeScript · Tailwind CSS</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-mono text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
