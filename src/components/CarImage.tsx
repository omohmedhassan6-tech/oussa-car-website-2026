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
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EBF2FC] via-[#DCE7F6] to-[#C8D9EE] text-[#1D4ED8] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Car className="h-9 w-9 opacity-75" strokeWidth={1.5} />
        <span className="font-display text-sm font-semibold tracking-wider text-[#0A2540] text-center px-4">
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
