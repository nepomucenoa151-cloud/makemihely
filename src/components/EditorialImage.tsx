import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Michelly Felix Beauty',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFEA] via-[#EAE2D9] to-[#DFD4C8] p-6 text-center text-[#57504B] ${className}`}
      >
        <Sparkles className="mb-2 h-6 w-6 text-[#8C6D5A]" aria-hidden="true" />
        <span className="font-serif text-lg font-medium text-[#1C1917]">{fallbackLabel}</span>
        <span className="mt-1 text-xs text-[#57504B]">Centro, Araras - SP</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
