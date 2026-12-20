import type { ProjectItem } from '../types/portfolio';

interface WorkflowPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Restrained inline SVG architecture preview shown when no demo GIF/MP4/screenshot
 * has been supplied yet under public/projects/.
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
  tag,
  children,
}: {
  label: string;
  tag: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--svg-bg)]">
      <svg
        viewBox="0 0 480 270"
        className="h-full w-full block"
        role="img"
        aria-label={label}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`dots-${tag}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.9" fill="var(--grid-dot)" />
          </pattern>
        </defs>
        <rect width="480" height="270" fill="var(--svg-bg)" />
        <rect width="480" height="270" fill={`url(#dots-${tag})`} />
        {children}
      </svg>
    </div>
  );
}

function PreviewRagTelegram() {
  return (
    <SvgFrame
      tag="r1"
      label="Workflow preview: Hybrid RAG LangGraph Telegram assistant with Render cron ingestion"
    >
      {/* Top cron lane */}
      <rect x="28" y="24" width="424" height="58" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="44" y="44" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        CRON SERVICE · 17,47 * * * * UTC
      </text>
      <rect x="44" y="52" width="110" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="99" y="65" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Drive / Docling
      </text>
      <line x1="154" y1="62" x2="184" y2="62" stroke="var(--svg-line)" strokeWidth="1.4" />
      <polygon points="184,58.5 190,62 184,65.5" fill="var(--svg-line)" />
      <rect x="192" y="52" width="116" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <text x="250" y="65" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        768d Embeddings
      </text>
      <line x1="308" y1="62" x2="338" y2="62" stroke="var(--svg-line)" strokeWidth="1.4" />
      <polygon points="338,58.5 344,62 338,65.5" fill="var(--svg-line)" />
      <rect x="346" y="52" width="90" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <text x="391" y="65" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Staged Swap
      </text>

      {/* Connector down to pgvector */}
      <line x1="391" y1="82" x2="391" y2="112" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1="391" y1="112" x2="210" y2="112" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1="210" y1="112" x2="210" y2="128" stroke="var(--accent)" strokeWidth="1.3" />
      <polygon points="206.5,126 210,132 213.5,126" fill="var(--accent)" />

      {/* Main LangGraph web lane */}
      <text x="28" y="120" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        WEB RUNTIME · LANGGRAPH
      </text>
      <rect x="28" y="134" width="102" height="58" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="79" y="159" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Telegram
      </text>
      <text x="79" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        /rule + scope
      </text>

      <line x1="130" y1="163" x2="152" y2="163" stroke="var(--svg-line)" strokeWidth="1.5" />
      <polygon points="150,159.5 156,163 150,166.5" fill="var(--svg-line)" />

      <rect x="158" y="134" width="114" height="58" rx="8" fill="var(--svg-node)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="215" y="159" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Hybrid RAG
      </text>
      <text x="215" y="176" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        FTS + pgvector
      </text>

      <line x1="272" y1="163" x2="294" y2="163" stroke="var(--svg-line)" strokeWidth="1.5" />
      <polygon points="292,159.5 298,163 292,166.5" fill="var(--svg-line)" />

      <rect x="300" y="134" width="152" height="58" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="376" y="159" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Audit &amp; Reply
      </text>
      <text x="376" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        citations · repair
      </text>

      {/* Bottom status bar */}
      <rect x="28" y="210" width="424" height="34" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <circle cx="45" cy="227" r="3.5" fill="var(--accent)" />
      <text x="56" y="230.5" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        gemini-4-hydrogen · flash-lite fallback · leases · RRF
      </text>
    </SvgFrame>
  );
}

function PreviewInventoryBot() {
  const cells = Array.from({ length: 21 }, (_, idx) => idx);
  return (
    <SvgFrame
      tag="y1"
      label="Workflow preview: Gemini Vision card recognition, idempotent writes, and 7 by 7 inventory grids"
    >
      {/* Photo input */}
      <rect x="28" y="42" width="102" height="106" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <rect x="42" y="56" width="74" height="54" rx="5" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <rect x="58" y="64" width="42" height="38" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <line x1="65" y1="74" x2="93" y2="74" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="65" y1="82" x2="88" y2="82" stroke="var(--svg-line)" strokeWidth="1.2" />
      <line x1="65" y1="90" x2="91" y2="90" stroke="var(--svg-line)" strokeWidth="1.2" />
      <text x="79" y="131" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Card Photo / CSV
      </text>

      <line x1="130" y1="95" x2="156" y2="95" stroke="var(--svg-line)" strokeWidth="1.5" />
      <polygon points="154,91.5 160,95 154,98.5" fill="var(--svg-line)" />

      {/* Center verify & idempotent node */}
      <rect x="162" y="42" width="132" height="106" rx="8" fill="var(--svg-node)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="228" y="66" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Gemini Vision
      </text>
      <text x="228" y="82" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        + Yuyutei lookup
      </text>
      <rect x="178" y="95" width="100" height="19" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <text x="228" y="108" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        owner review
      </text>
      <rect x="178" y="120" width="100" height="19" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="228" y="133" textAnchor="middle" fill="var(--accent)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        idempotent key
      </text>

      <line x1="294" y1="95" x2="320" y2="95" stroke="var(--svg-line)" strokeWidth="1.5" />
      <polygon points="318,91.5 324,95 318,98.5" fill="var(--svg-line)" />

      {/* Mini grid output representation */}
      <rect x="326" y="42" width="126" height="106" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="389" y="61" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        7×7 PNG GRID
      </text>
      <g transform="translate(340, 70)">
        {cells.map((idx) => {
          const col = idx % 7;
          const row = Math.floor(idx / 7);
          const highlight = idx === 3 || idx === 11 || idx === 16;
          return (
            <rect
              key={idx}
              x={col * 14.5}
              y={row * 16}
              width="11.5"
              height="13"
              rx="1.5"
              fill={highlight ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={highlight ? 'var(--accent-border)' : 'var(--svg-stroke)'}
              strokeWidth="0.9"
            />
          );
        })}
      </g>
      <text x="389" y="136" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        2240×3000 · 49/pg
      </text>

      {/* Bottom specs bar */}
      <rect x="28" y="172" width="424" height="68" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="46" y="196" fill="var(--text-muted)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
        AUTOMATED DAILY MAINTENANCE · ASIA/HO_CHI_MINH
      </text>
      <rect x="46" y="206" width="120" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <text x="106" y="220" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        00:00 Backup
      </text>
      <rect x="178" y="206" width="124" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <text x="240" y="220" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        00:30 Grid Sync
      </text>
      <rect x="314" y="206" width="120" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="374" y="220" textAnchor="middle" fill="var(--accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Shift-JIS / UTF-8
      </text>
    </SvgFrame>
  );
}

function PreviewShopWebsite() {
  return (
    <SvgFrame
      tag="w1"
      label="Workflow preview: Chow05 Shop Website live catalogue across JP, EN, and AE editions"
    >
      {/* Browser chrome */}
      <rect x="32" y="24" width="416" height="220" rx="10" fill="var(--svg-node)" stroke="var(--svg-stroke)" strokeWidth="1.2" />
      <line x1="32" y1="54" x2="448" y2="54" stroke="var(--svg-stroke)" />
      <circle cx="50" cy="39" r="3.5" fill="var(--svg-stroke)" />
      <circle cx="63" cy="39" r="3.5" fill="var(--svg-stroke)" />
      <circle cx="76" cy="39" r="3.5" fill="var(--svg-stroke)" />
      <rect x="104" y="30" width="212" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <text x="210" y="42" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        www.chow05.click
      </text>
      <rect x="372" y="30" width="60" height="18" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <circle cx="384" cy="39" r="2.8" fill="var(--accent)" />
      <text x="408" y="42" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        LIVE
      </text>

      {/* Search bar & edition tabs */}
      <rect x="52" y="68" width="238" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
      <text x="64" y="83" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Web Worker search (EN/JP/Code)
      </text>
      {['JP', 'EN', 'AE'].map((ed, i) => (
        <g key={ed} transform={`translate(${304 + i * 44}, 68)`}>
          <rect
            width="38"
            height="24"
            rx="5"
            fill={i === 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={i === 0 ? 'var(--accent-border)' : 'var(--svg-stroke)'}
          />
          <text
            x="19"
            y="15.5"
            textAnchor="middle"
            fill={i === 0 ? 'var(--accent)' : 'var(--text-secondary)'}
            fontSize="9.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            {ed}
          </text>
        </g>
      ))}

      {/* Mini card grid */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${52 + i * 97}, 106)`}>
          <rect width="85" height="96" rx="6" fill="var(--bg-subtle)" stroke="var(--svg-stroke)" />
          <rect x="8" y="8" width="69" height="52" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
          <rect x="8" y="67" width="46" height="6" rx="2" fill="var(--svg-line)" opacity="0.55" />
          <rect x="8" y="79" width="28" height="8" rx="3" fill="var(--accent-soft)" />
          <text x="77" y="86" textAnchor="end" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">
            QTY
          </text>
        </g>
      ))}

      {/* Polling footer strip */}
      <line x1="32" y1="216" x2="448" y2="216" stroke="var(--svg-stroke)" />
      <text x="52" y="233" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        /api/catalogue · 5s ETag poll · Drive rev URLs · 3 Supabase DBs
      </text>
    </SvgFrame>
  );
}

function PreviewVideoPlatform() {
  const stages = [
    { id: '01', name: 'script', sub: 'Gemini' },
    { id: '02', name: 'speech', sub: 'TTS / 409' },
    { id: '03', name: 'prompts', sub: 'SRT map' },
    { id: '04', name: 'images', sub: 'pinned' },
    { id: '05', name: 'package', sub: 'ZIP pack' },
  ];
  return (
    <SvgFrame
      tag="v1"
      label="Workflow preview: 5-stage checkpointed video content generation pipeline"
    >
      <text x="28" y="42" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        FIFO QUEUE · DB CHECKPOINT AFTER EVERY STAGE
      </text>

      {stages.map((st, idx) => {
        const x = 28 + idx * 87;
        const accent = st.name === 'speech' || st.name === 'package';
        return (
          <g key={st.id}>
            <rect
              x={x}
              y="62"
              width="76"
              height="80"
              rx="8"
              fill="var(--svg-node)"
              stroke={accent ? 'var(--accent-border)' : 'var(--svg-stroke)'}
              strokeWidth={accent ? '1.4' : '1'}
            />
            <text
              x={x + 12}
              y="81"
              fill="var(--text-muted)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {st.id}
            </text>
            <text
              x={x + 38}
              y="106"
              textAnchor="middle"
              fill={accent ? 'var(--accent)' : 'var(--text)'}
              fontSize="10.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {st.name}
            </text>
            <text
              x={x + 38}
              y="125"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {st.sub}
            </text>
            {idx < stages.length - 1 && (
              <>
                <line x1={x + 76} y1="102" x2={x + 86} y2="102" stroke="var(--svg-line)" strokeWidth="1.4" />
                <polygon points={`${x + 82},98.5 ${x + 87},102 ${x + 82},105.5`} fill="var(--svg-line)" />
              </>
            )}
          </g>
        );
      })}

      {/* Bottom guarantees */}
      <rect x="28" y="168" width="136" height="62" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="42" y="191" fill="var(--accent)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        SSE LIVE STREAM
      </text>
      <text x="42" y="210" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        polling fallback
      </text>

      <rect x="176" y="168" width="136" height="62" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="190" y="191" fill="var(--text)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        BILLING SAFE
      </text>
      <text x="190" y="210" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        no auto-retry (409)
      </text>

      <rect x="324" y="168" width="128" height="62" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="338" y="191" fill="var(--text)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        CAPCUT ZIP
      </text>
      <text x="338" y="210" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        manifest + SRT/MP3
      </text>
    </SvgFrame>
  );
}

function PreviewGenericWorkflow({
  project,
  compact,
}: {
  project: ProjectItem;
  compact: boolean;
}) {
  return (
    <SvgFrame
      tag={`p-${project.id}`}
      label={`Workflow diagram for project ${project.id}: ${project.title}`}
    >
      <text x="28" y="42" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        {`PROJECT ${project.id} / 17 · ${project.code ?? project.groupLabel.toUpperCase()}`}
      </text>
      {project.workflow.map((step, i) => {
        const x = 28 + i * 146;
        const isMid = i === 1;
        return (
          <g key={step.step}>
            <rect
              x={x}
              y={compact ? 72 : 68}
              width="128"
              height={compact ? 112 : 122}
              rx="8"
              fill="var(--svg-node)"
              stroke={isMid ? 'var(--accent-border)' : 'var(--svg-stroke)'}
              strokeWidth={isMid ? '1.4' : '1'}
            />
            <text
              x={x + 14}
              y="92"
              fill="var(--accent)"
              fontSize="10"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {step.step}
            </text>
            <text
              x={x + 14}
              y="118"
              fill="var(--text)"
              fontSize="12"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {step.title}
            </text>
            <foreignObject x={x + 14} y="128" width="102" height="60">
              <div
                style={{
                  fontSize: '9.5px',
                  lineHeight: '1.35',
                  color: 'var(--text-secondary)',
                  fontFamily: 'JetBrains Mono, monospace',
                  overflow: 'hidden',
                }}
              >
                {step.flow}
              </div>
            </foreignObject>
            {i < 2 && (
              <>
                <line x1={x + 128} y1="128" x2={x + 144} y2="128" stroke="var(--svg-line)" strokeWidth="1.4" />
                <polygon points={`${x + 140},124.5 ${x + 146},128 ${x + 140},131.5`} fill="var(--svg-line)" />
              </>
            )}
          </g>
        );
      })}
      <rect x="28" y="210" width="424" height="32" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" />
      <text x="42" y="230" fill="var(--text-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        {project.badges.slice(0, 3).join('  ·  ')}
      </text>
    </SvgFrame>
  );
}

/**
 * Responsive 3-step inline SVG system workflow diagram for the Case-Study Drawer.
 */
export function SystemWorkflowDiagram({ project }: { project: ProjectItem }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--svg-bg)] p-4 sm:p-5">
      {/* Desktop / tablet crisp horizontal SVG flow */}
      <svg
        viewBox="0 0 720 166"
        className="hidden sm:block w-full h-auto"
        role="img"
        aria-label={`Three-step system workflow for ${project.title}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {project.workflow.map((step, idx) => {
          const x = idx * 248;
          const active = idx === 1;
          return (
            <g key={step.step}>
              <rect
                x={x + 2}
                y="8"
                width="220"
                height="150"
                rx="10"
                fill="var(--svg-node)"
                stroke={active ? 'var(--accent-border)' : 'var(--svg-stroke)'}
                strokeWidth={active ? '1.5' : '1'}
              />
              <rect
                x={x + 18}
                y="24"
                width="32"
                height="20"
                rx="4"
                fill="var(--accent-soft)"
                stroke="var(--accent-border)"
              />
              <text
                x={x + 34}
                y="37.5"
                textAnchor="middle"
                fill="var(--accent)"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {step.step}
              </text>
              <text
                x={x + 18}
                y="68"
                fill="var(--text)"
                fontSize="14.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {step.title}
              </text>
              <foreignObject x={x + 18} y="79" width="188" height="68">
                <div
                  style={{
                    fontSize: '11.5px',
                    lineHeight: '1.45',
                    color: 'var(--text-secondary)',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {step.flow}
                </div>
              </foreignObject>
              {idx < 2 && (
                <g>
                  <line
                    x1={x + 222}
                    y1="83"
                    x2={x + 245}
                    y2="83"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                  />
                  <polygon
                    points={`${x + 240},78 ${x + 248},83 ${x + 240},88`}
                    fill="var(--accent)"
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Mobile stacked flow for crisp readability at 360px */}
      <ol className="sm:hidden flex flex-col gap-3">
        {project.workflow.map((step, idx) => (
          <li key={step.step} className="relative flex flex-col gap-1.5">
            <div
              className={`rounded-lg border p-3.5 bg-[var(--svg-node)] ${
                idx === 1 ? 'border-[var(--accent-border)]' : 'border-[var(--border)]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex rounded px-1.5 py-0.5 text-[11px] font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                  {step.step}
                </span>
                <span className="text-sm font-semibold text-[var(--text)]">{step.title}</span>
              </div>
              <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                {step.flow}
              </p>
            </div>
            {idx < 2 && (
              <div className="flex justify-center text-[var(--accent)] text-xs font-mono" aria-hidden="true">
                ↓
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
