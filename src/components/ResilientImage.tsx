import { useState } from 'react';
import { CloudLightning } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({ src, alt, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0d1933] via-[#17213a] to-[#231e44] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CloudLightning className="h-8 w-8 text-[#8ed5ff]/75" aria-hidden="true" />
        <span className="max-w-xs text-xs font-medium text-[#bdc8d1]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
