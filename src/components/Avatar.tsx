import { useState } from 'react';
import { hasPublicAsset, resolvePublicAsset } from '../utils/assets';

interface AvatarProps {
  src: string;
  alt: string;
  initials: string;
  className?: string;
}

export function Avatar({ src, alt, initials, className = '' }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const canLoad = Boolean(src) && hasPublicAsset(src) && !failed;

  if (!canLoad) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[var(--bg-subtle)] text-[var(--accent)] font-mono font-semibold tracking-tight select-none ${className}`}
      >
        <span>{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvePublicAsset(src)}
      alt={alt}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
}
