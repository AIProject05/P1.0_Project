import { useState } from 'react';
import type { ProjectItem } from '../types/portfolio';
import { hasPublicAsset, resolvePublicAsset } from '../utils/assets';
import { WorkflowPreview } from './WorkflowPreview';

interface MediaPreviewProps {
  project: ProjectItem;
  gallery?: boolean;
  className?: string;
}

/**
 * Supports looping muted .mp4 demos, animated .gif, and .png/.webp screenshots
 * from public/projects/. Falls back gracefully to an inline SVG workflow preview.
 */
export function MediaPreview({ project, gallery = false, className = '' }: MediaPreviewProps) {
  const validItems = project.media.filter((item) => hasPublicAsset(item.src));
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const activeItem = validItems[selectedIndex];
  const activeFailed = activeItem ? Boolean(failedSrcs[activeItem.src]) : true;

  if (!activeItem || activeFailed) {
    return (
      <div className={`aspect-video w-full overflow-hidden rounded-lg border border-[var(--border)] ${className}`}>
        <WorkflowPreview project={project} />
      </div>
    );
  }

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--svg-bg)]">
        {activeItem.type === 'video' ? (
          <video
            src={resolvePublicAsset(activeItem.src)}
            poster={activeItem.poster ? resolvePublicAsset(activeItem.poster) : undefined}
            autoPlay
            loop
            muted
            playsInline
            controls={gallery}
            preload="metadata"
            aria-label={activeItem.alt}
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [activeItem.src]: true }))
            }
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={resolvePublicAsset(activeItem.src)}
            alt={activeItem.alt}
            loading="lazy"
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [activeItem.src]: true }))
            }
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {gallery && activeItem.caption && (
        <p className="text-xs text-[var(--text-muted)] font-mono">{activeItem.caption}</p>
      )}

      {gallery && validItems.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {validItems.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`rounded-md border px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer ${
                idx === selectedIndex
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              {item.type === 'video' ? `Demo ${idx + 1}` : `Shot ${idx + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
