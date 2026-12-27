import { useState } from 'react';
import { Compass } from 'lucide-react';
import { IMAGE_MAP } from '../data/catalog';
import type { ImageKey } from '../types';

interface SafeImageProps {
  imageKey: ImageKey;
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  imageKey,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = IMAGE_MAP[imageKey] ?? IMAGE_MAP.halong;

  if (failed) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#DCE6E2] via-[#EEF2F0] to-[#CBD9D3] flex flex-col items-center justify-center gap-2 text-[#44524C] p-4 text-center"
        role="img"
        aria-label={alt ?? asset.alt}
      >
        <Compass className="w-7 h-7 text-[#0F5C52]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide">{asset.label}</span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={alt ?? asset.alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
