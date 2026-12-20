interface InlineTextProps {
  text: string;
  className?: string;
}

/**
 * Renders plain prose safely, styling backtick-wrapped spans as subtle inline monospace chips.
 */
export function InlineText({ text, className }: InlineTextProps) {
  if (!text.includes('`')) {
    return <span className={className}>{text}</span>;
  }

  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="rounded px-1.5 py-0.5 text-[0.86em] font-mono bg-[var(--bg-subtle)] text-[var(--accent)] border border-[var(--border)] whitespace-nowrap"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}
