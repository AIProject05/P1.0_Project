import type { ProjectItem } from '../types/portfolio';

interface WorkflowPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Moonlit Atlas minimal schematic line-art SVG previews shown on project cards
 * and as fallback when no demo media file is present under public/projects/.
 */
export function WorkflowPreview({ project, compact = false }: WorkflowPreviewProps) {
  if (project.id === '08') return <PreviewRagTelegram />;
  if (project.id === '09') return <PreviewInventoryBot />;
  if (project.id === '10') return <PreviewShopWebsite />;
  if (project.id === '11') return <PreviewVideoPlatform />;
  return <PreviewGenericWorkflow project={project} compact={compact} />;
}

function SvgFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-transparent">
      <svg
        viewBox="0 0 360 190"
        className="h-full w-full block"
        role="img"
        aria-label={label}
        xmlns="http://www.w3.org/2000/svg"
      >
        {children}
      </svg>
    </div>
  );
}

/** Project 08: Document -> Stacked Isometric Planes -> Telegram */
function PreviewRagTelegram() {
  return (
    <SvgFrame label="Schematic diagram: Document ingestion through hybrid RAG layers to Telegram assistant">
      {/* Subtle orbital circle behind center */}
      <circle cx="180" cy="96" r="68" stroke="var(--orbit-line)" strokeWidth="1" strokeDasharray="3 4" fill="none" />

      {/* Left document */}
      <g transform="translate(36, 56)" stroke="var(--svg-line)" strokeWidth="1.6" fill="var(--svg-node)">
        <rect x="0" y="0" width="54" height="72" rx="6" />
        <line x1="11" y1="18" x2="43" y2="18" strokeOpacity="0.9" />
        <line x1="11" y1="29" x2="43" y2="29" strokeOpacity="0.7" />
        <line x1="11" y1="40" x2="36" y2="40" strokeOpacity="0.7" />
        <line x1="11" y1="51" x2="30" y2="51" strokeOpacity="0.55" />
      </g>

      {/* Arrow 1 */}
      <path d="M98 92 H122 M116 86 L122 92 L116 98" stroke="var(--accent)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* Center stacked isometric RAG planes */}
      <g transform="translate(180, 96)">
        <polygon points="0,12 46,34 0,56 -46,34" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.3" />
        <polygon points="0,-6 46,16 0,38 -46,16" fill="var(--svg-plane)" stroke="var(--accent)" strokeWidth="1.4" opacity="0.88" />
        <polygon points="0,-24 46,-2 0,20 -46,-2" fill="var(--svg-plane-top)" stroke="var(--accent-bright)" strokeWidth="1.5" />
        <polygon points="0,-42 46,-20 0,2 -46,-20" fill="var(--svg-plane-top)" stroke="var(--accent-bright)" strokeWidth="1.5" opacity="0.95" />
      </g>

      {/* Arrow 2 */}
      <path d="M236 92 H260 M254 86 L260 92 L254 98" stroke="var(--accent)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right Telegram circle */}
      <g transform="translate(296, 92)">
        <circle cx="0" cy="0" r="28" fill="var(--svg-node)" stroke="var(--accent)" strokeWidth="1.5" />
        <path
          d="M-11 1 L11 -9 L6 12 L-1 5 L-11 1 Z M-1 5 L11 -9"
          stroke="var(--text)"
          strokeWidth="1.4"
          fill="var(--svg-plane)"
          strokeLinejoin="round"
        />
      </g>
    </SvgFrame>
  );
}

/** Project 09: Image frame -> 3 recognition pills (Product / Card / Recognition) */
function PreviewInventoryBot() {
  return (
    <SvgFrame label="Schematic diagram: Card photo recognition pipeline into structured inventory fields">
      <circle cx="110" cy="96" r="64" stroke="var(--orbit-line)" strokeWidth="1" strokeDasharray="3 4" fill="none" />

      {/* Left viewfinder box */}
      <g transform="translate(46, 52)" stroke="var(--accent)" strokeWidth="1.6" fill="none">
        <path d="M0 16 V0 H16 M76 0 H92 V16 M92 68 V84 H76 M16 84 H0 V68" strokeLinecap="round" />
        <rect x="12" y="14" width="68" height="56" rx="4" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.3" />
        <circle cx="32" cy="34" r="6" stroke="var(--accent-bright)" strokeWidth="1.4" />
        <path d="M18 62 L38 42 L54 55 L64 46 L76 62" stroke="var(--text)" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      {/* Connector branching */}
      <path
        d="M144 94 H176 M176 94 V48 H200 M176 94 H200 M176 94 V140 H200"
        stroke="var(--svg-line)"
        strokeWidth="1.4"
        fill="none"
      />
      <circle cx="176" cy="94" r="2.8" fill="var(--accent)" />

      {/* Right pills */}
      {[
        { y: 30, label: 'Product', icon: '□' },
        { y: 76, label: 'Card ID', icon: '▤' },
        { y: 122, label: 'Verified', icon: '✓' },
      ].map((item, idx) => (
        <g key={item.label} transform={`translate(204, ${item.y})`}>
          <rect
            x="0"
            y="0"
            width="112"
            height="36"
            rx="10"
            fill={idx === 2 ? 'var(--svg-plane-top)' : 'var(--svg-node)'}
            stroke={idx === 2 ? 'var(--accent)' : 'var(--svg-line)'}
            strokeWidth="1.3"
          />
          <text
            x="16"
            y="22.5"
            fill="var(--accent)"
            fontSize="12"
            fontFamily="JetBrains Mono, monospace"
          >
            {item.icon}
          </text>
          <text
            x="36"
            y="22"
            fill="var(--text)"
            fontSize="11.5"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {item.label}
          </text>
        </g>
      ))}
    </SvgFrame>
  );
}

/** Project 10: Minimal wireframe e-commerce browser */
function PreviewShopWebsite() {
  return (
    <SvgFrame label="Schematic diagram: Chow05 live e-commerce storefront catalogue">
      <circle cx="180" cy="96" r="66" stroke="var(--orbit-line)" strokeWidth="1" strokeDasharray="3 4" fill="none" />

      <g transform="translate(56, 32)">
        {/* Window frame */}
        <rect
          x="0"
          y="0"
          width="248"
          height="130"
          rx="10"
          fill="var(--svg-node)"
          stroke="var(--svg-line)"
          strokeWidth="1.5"
        />
        <line x1="0" y1="24" x2="248" y2="24" stroke="var(--svg-stroke)" strokeWidth="1.2" />
        <circle cx="14" cy="12" r="2.8" fill="var(--svg-line)" />
        <circle cx="24" cy="12" r="2.8" fill="var(--svg-line)" opacity="0.7" />
        <circle cx="34" cy="12" r="2.8" fill="var(--svg-line)" opacity="0.45" />

        {/* Live URL label */}
        <text
          x="234"
          y="15.5"
          textAnchor="end"
          fill="var(--accent)"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          chow05.click
        </text>

        {/* Cart icon */}
        <g transform="translate(112, 34)" stroke="var(--accent-bright)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 0 H4 L7 14 H20 L23 4 H5" />
          <circle cx="9" cy="19" r="1.6" fill="var(--accent-bright)" />
          <circle cx="18" cy="19" r="1.6" fill="var(--accent-bright)" />
        </g>

        {/* 3 catalogue cards */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${18 + i * 74}, 66)`}>
            <rect
              x="0"
              y="0"
              width="64"
              height="36"
              rx="4"
              fill={i === 1 ? 'var(--svg-plane-top)' : 'var(--svg-plane)'}
              stroke={i === 1 ? 'var(--accent)' : 'var(--svg-stroke)'}
              strokeWidth="1.2"
            />
            <line x1="4" y1="45" x2="56" y2="45" stroke="var(--svg-line)" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
            <line x1="4" y1="53" x2="40" y2="53" stroke="var(--svg-line)" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
          </g>
        ))}
      </g>
    </SvgFrame>
  );
}

/** Project 11: Text/Image inputs -> Stacked layers -> Video play screen */
function PreviewVideoPlatform() {
  return (
    <SvgFrame label="Schematic diagram: Text and image inputs flowing through AI stages into video output">
      <circle cx="180" cy="96" r="66" stroke="var(--orbit-line)" strokeWidth="1" strokeDasharray="3 4" fill="none" />

      {/* Top input: Text script */}
      <g transform="translate(36, 40)" stroke="var(--svg-line)" strokeWidth="1.4" fill="var(--svg-node)">
        <rect x="0" y="0" width="48" height="44" rx="6" />
        <text x="8" y="17" fill="var(--accent-bright)" fontSize="11" fontWeight="700" fontFamily="Newsreader, serif" stroke="none">
          T
        </text>
        <line x1="18" y1="14" x2="40" y2="14" />
        <line x1="8" y1="26" x2="40" y2="26" strokeOpacity="0.7" />
        <line x1="8" y1="34" x2="32" y2="34" strokeOpacity="0.5" />
      </g>

      {/* Bottom input: Image frame */}
      <g transform="translate(36, 108)" stroke="var(--svg-line)" strokeWidth="1.4" fill="var(--svg-node)">
        <rect x="0" y="0" width="48" height="44" rx="6" />
        <circle cx="15" cy="15" r="3.5" stroke="var(--accent)" fill="none" />
        <path d="M8 36 L20 22 L30 30 L36 25 L42 36" fill="none" stroke="var(--text)" strokeWidth="1.2" />
      </g>

      {/* Merge connectors */}
      <path d="M84 62 H104 V92 H122 M84 130 H104 V92" stroke="var(--svg-line)" strokeWidth="1.4" fill="none" />

      {/* Center stacked layers */}
      <g transform="translate(178, 96)">
        <polygon points="0,10 42,30 0,50 -42,30" fill="var(--svg-plane)" stroke="var(--svg-line)" strokeWidth="1.3" />
        <polygon points="0,-8 42,12 0,32 -42,12" fill="var(--svg-plane)" stroke="var(--accent)" strokeWidth="1.4" />
        <polygon points="0,-26 42,-6 0,14 -42,-6" fill="var(--svg-plane-top)" stroke="var(--accent-bright)" strokeWidth="1.5" />
        <polygon points="0,-44 42,-24 0,-4 -42,-24" fill="var(--svg-plane-top)" stroke="var(--accent-bright)" strokeWidth="1.5" />
      </g>

      {/* Arrow out */}
      <path d="M230 92 H254 M248 86 L254 92 L248 98" stroke="var(--accent)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right video output */}
      <g transform="translate(262, 58)">
        <rect x="0" y="0" width="66" height="68" rx="8" fill="var(--svg-node)" stroke="var(--accent)" strokeWidth="1.5" />
        <rect x="8" y="10" width="50" height="36" rx="4" fill="var(--svg-plane)" stroke="var(--svg-stroke)" strokeWidth="1" />
        <polygon points="28,20 28,36 42,28" fill="var(--accent-bright)" opacity="0.9" />
        <line x1="12" y1="56" x2="54" y2="56" stroke="var(--svg-line)" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="28" cy="56" r="2.8" fill="var(--accent-bright)" />
      </g>
    </SvgFrame>
  );
}

/** Generic isometric schematic for projects 01-07 and 12-17 */
function PreviewGenericWorkflow({
  project,
  compact,
}: {
  project: ProjectItem;
  compact: boolean;
}) {
  return (
    <SvgFrame label={`Schematic workflow diagram for project ${project.id}: ${project.title}`}>
      <circle cx="180" cy="96" r={compact ? 56 : 64} stroke="var(--orbit-line)" strokeWidth="1" strokeDasharray="3 4" fill="none" />
      {project.workflow.map((step, i) => {
        const x = 22 + i * 112;
        const isMid = i === 1;
        return (
          <g key={step.step}>
            <rect
              x={x}
              y="48"
              width="92"
              height="94"
              rx="10"
              fill={isMid ? 'var(--svg-plane-top)' : 'var(--svg-node)'}
              stroke={isMid ? 'var(--accent)' : 'var(--svg-line)'}
              strokeWidth={isMid ? '1.5' : '1.2'}
            />
            <text
              x={x + 12}
              y="70"
              fill="var(--accent)"
              fontSize="10"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {step.step}
            </text>
            <text
              x={x + 12}
              y="92"
              fill="var(--text)"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="Newsreader, serif"
            >
              {step.title}
            </text>
            <foreignObject x={x + 12} y="100" width="70" height="36">
              <div
                style={{
                  fontSize: '8.5px',
                  lineHeight: '1.3',
                  color: 'var(--text-secondary)',
                  fontFamily: 'JetBrains Mono, monospace',
                  overflow: 'hidden',
                }}
              >
                {step.flow}
              </div>
            </foreignObject>
            {i < 2 && (
              <path
                d={`M${x + 92} 95 H${x + 110} M${x + 105} 90 L${x + 110} 95 L${x + 105} 100`}
                stroke="var(--accent)"
                strokeWidth="1.4"
                fill="none"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
    </SvgFrame>
  );
}

/**
 * Responsive 3-step Plan -> Retrieve & Rank -> Assess horizontal workflow diagram
 * for the Case Study Drawer (matching Mockup 6).
 */
export function SystemWorkflowDiagram({ project }: { project: ProjectItem }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--svg-bg)] p-4 sm:p-5">
      {/* Subtle curved planetary arc inside the workflow box */}
      <svg
        viewBox="0 0 800 120"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-55"
      >
        <path d="M0 110 Q400 18 800 110" stroke="var(--accent)" strokeWidth="1.2" opacity="0.6" />
        <ellipse cx="400" cy="210" rx="480" ry="155" stroke="var(--orbit-line)" strokeWidth="0.9" />
      </svg>

      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {project.workflow.map((step, idx) => {
          const isMid = idx === 1;
          const chips = step.flow
            .split(/→|->|·|,/)
            .map((s) => s.trim())
            .filter((s) => s.length > 0 && s.length <= 24)
            .slice(0, 4);

          return (
            <div key={step.step} className="relative flex flex-col">
              <div
                className={`flex h-full flex-col rounded-xl border bg-[var(--bg-elevated)]/90 p-4 backdrop-blur-sm ${
                  isMid ? 'border-[var(--accent-border)]' : 'border-[var(--border)]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${
                      isMid
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)] node-glow'
                        : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {step.step}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-serif-display text-lg font-medium leading-tight text-[var(--text)]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {step.flow}
                    </p>
                  </div>
                </div>

                {chips.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-3.5">
                    {chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Right arrow indicator on desktop */}
              {idx < 2 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 items-center justify-center text-[var(--accent)] font-mono text-sm"
                >
                  →
                </span>
              )}
              {idx < 2 && (
                <div
                  aria-hidden="true"
                  className="flex sm:hidden justify-center pt-1 text-[var(--accent)] font-mono text-xs"
                >
                  ↓
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
