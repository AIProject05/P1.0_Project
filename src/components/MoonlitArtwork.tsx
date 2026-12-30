/**
 * Reusable Moonlit Atlas SVG artwork:
 * - Detailed etched Moon/Daylight orb with craters, atmospheric halo & orbital rings
 * - Sweeping curved planetary horizon arc with latitude/longitude grid lines
 * - Delicate starfield crosshair glints
 *
 * All elements respond smoothly to .dark (Moon Mode) and .light (Daylight Mode)
 * using CSS variables and Tailwind dark: utilities.
 */

export function MoonOrb({
  className = '',
  idSuffix = 'hero',
}: {
  className?: string;
  idSuffix?: string;
}) {
  const gradId = `moonlit-orb-${idSuffix}`;
  const haloId = `moonlit-halo-${idSuffix}`;
  const clipId = `moonlit-clip-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="44%" stopColor="var(--accent)" stopOpacity="0.26" />
          <stop offset="72%" stopColor="var(--accent)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gradId} cx="34%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#f2f8ff" stopOpacity="0.98" />
          <stop offset="38%" stopColor="#b8d6f6" stopOpacity="0.88" />
          <stop offset="72%" stopColor="#5a84b5" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#1b3454" stopOpacity="0.48" />
        </radialGradient>
        <clipPath id={clipId}>
          <circle cx="110" cy="110" r="62" />
        </clipPath>
      </defs>

      {/* Outer atmospheric glow */}
      <circle cx="110" cy="110" r="106" fill={`url(#${haloId})`} />

      {/* Delicate orbital rings */}
      <ellipse
        cx="110"
        cy="110"
        rx="92"
        ry="34"
        transform="rotate(-24 110 110)"
        stroke="var(--orbit-line)"
        strokeWidth="0.9"
        strokeDasharray="3 4"
      />
      <circle
        cx="110"
        cy="110"
        r="78"
        stroke="var(--orbit-line)"
        strokeWidth="0.8"
        strokeDasharray="2 5"
      />

      {/* Moon body */}
      <circle cx="110" cy="110" r="62" fill={`url(#${gradId})`} opacity="0.92" />

      {/* Subtle etched craters & maria */}
      <g clipPath={`url(#${clipId})`} opacity="0.42">
        <ellipse cx="92" cy="96" rx="22" ry="18" fill="#183254" opacity="0.55" />
        <ellipse cx="128" cy="126" rx="26" ry="20" fill="#132946" opacity="0.5" />
        <ellipse cx="124" cy="84" rx="13" ry="11" fill="#1b375c" opacity="0.4" />
        <circle cx="82" cy="128" r="14" fill="#1d3c63" opacity="0.38" />
        <circle cx="96" cy="82" r="6" fill="#0d213b" opacity="0.45" />
        <circle cx="112" cy="108" r="8" fill="#0e223d" opacity="0.36" />
        <circle cx="136" cy="102" r="5" fill="#0e223d" opacity="0.4" />
        <circle cx="78" cy="106" r="4" fill="#0e223d" opacity="0.35" />
        <circle cx="104" cy="144" r="9" fill="#142d4c" opacity="0.35" />
        {/* Crisp highlight crater rims */}
        <circle cx="96" cy="82" r="6.8" stroke="#eef6ff" strokeWidth="0.7" opacity="0.45" />
        <circle cx="112" cy="108" r="8.8" stroke="#eef6ff" strokeWidth="0.6" opacity="0.38" />
        <circle cx="136" cy="102" r="5.6" stroke="#eef6ff" strokeWidth="0.6" opacity="0.35" />
      </g>

      {/* Crisp moon limb highlight */}
      <circle
        cx="110"
        cy="110"
        r="62"
        stroke="var(--accent)"
        strokeWidth="1"
        opacity="0.55"
      />

      {/* Star glints */}
      <g fill="var(--accent)" opacity="0.75">
        <path d="M24 64 L25.5 69 L30.5 70.5 L25.5 72 L24 77 L22.5 72 L17.5 70.5 L22.5 69 Z" />
        <circle cx="192" cy="54" r="1.4" />
        <circle cx="198" cy="158" r="1.6" />
        <circle cx="42" cy="176" r="1.2" />
      </g>
    </svg>
  );
}

export function HorizonArc({
  className = '',
  idSuffix = 'hero',
}: {
  className?: string;
  idSuffix?: string;
}) {
  const fillId = `horizon-fill-${idSuffix}`;
  const rimId = `horizon-rim-${idSuffix}`;
  const clipId = `horizon-clip-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 1200 260"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={fillId} cx="50%" cy="105%" r="65%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="55%" stopColor="var(--bg-subtle)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="22%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="50%" stopColor="var(--accent-bright)" stopOpacity="0.88" />
          <stop offset="78%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <ellipse cx="600" cy="490" rx="760" ry="420" />
        </clipPath>
      </defs>

      {/* Atmosphere glow behind the arc */}
      <ellipse cx="600" cy="180" rx="560" ry="120" fill={`url(#${fillId})`} />

      {/* Planetary globe body */}
      <ellipse cx="600" cy="490" rx="760" ry="420" fill="var(--bg-elevated)" opacity="0.55" />

      {/* Wireframe latitude / longitude lines */}
      <g clipPath={`url(#${clipId})`} stroke="var(--orbit-line)" strokeWidth="0.9">
        <ellipse cx="600" cy="490" rx="710" ry="382" opacity="0.7" />
        <ellipse cx="600" cy="490" rx="640" ry="340" opacity="0.55" />
        <ellipse cx="600" cy="490" rx="550" ry="290" opacity="0.45" />
        <path d="M600 68 V260" opacity="0.75" />
        <path d="M600 68 Q450 155 340 260" opacity="0.55" />
        <path d="M600 68 Q750 155 860 260" opacity="0.55" />
        <path d="M600 68 Q280 140 120 260" opacity="0.4" />
        <path d="M600 68 Q920 140 1080 260" opacity="0.4" />
      </g>

      {/* Luminous rim line */}
      <path
        d="M80 218 Q600 -34 1120 218"
        stroke={`url(#${rimId})`}
        strokeWidth="1.6"
      />
      {/* Top center beacon dot */}
      <circle cx="600" cy="92" r="2.8" fill="var(--accent-bright)" />
    </svg>
  );
}

export function StarfieldDots({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g fill="var(--accent)" opacity="0.55">
        <circle cx="68" cy="42" r="1.1" />
        <circle cx="144" cy="98" r="1.4" />
        <circle cx="242" cy="36" r="1" />
        <circle cx="388" cy="64" r="1.5" />
        <circle cx="512" cy="28" r="1.2" />
        <circle cx="628" cy="76" r="1.3" />
        <circle cx="742" cy="48" r="1.1" />
        <circle cx="192" cy="184" r="1" opacity="0.6" />
        <circle cx="468" cy="144" r="1.1" opacity="0.5" />
        <circle cx="708" cy="186" r="1.4" opacity="0.6" />
      </g>
      <g stroke="var(--accent)" strokeWidth="0.8" opacity="0.45">
        <path d="M388 57 V71 M381 64 H395" />
        <path d="M628 70 V82 M622 76 H634" />
      </g>
    </svg>
  );
}
