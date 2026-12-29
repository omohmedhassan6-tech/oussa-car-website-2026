import { useState } from 'react';
import { Car } from 'lucide-react';

interface CarImageProps {
  src: string;
  alt: string;
  className?: string;
  brand?: string;
  priority?: boolean;
}

export function CarImage({ src, alt, className = '', brand, priority = false }: CarImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1C2330] via-[#141922] to-[#0C0F14] text-[#D4AF6A] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Car className="h-9 w-9 opacity-70" strokeWidth={1.5} />
        <span className="font-display text-sm font-semibold tracking-wider text-[#F5F2EB]/90 text-center px-4">
          {brand || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
