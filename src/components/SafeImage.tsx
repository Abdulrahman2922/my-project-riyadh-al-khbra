import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#EFECE5]',
  loading = 'lazy',
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [triedFallback, setTriedFallback] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);

  const handleError = () => {
    if (!triedFallback && fallbackSrc && fallbackSrc !== currentSrc) {
      setTriedFallback(true);
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed || !currentSrc) {
    return (
      <div
        className={`${containerClassName} flex flex-col items-center justify-center gap-3 p-6 text-center text-[#5C574F]`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 text-[#8A6035]" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm font-medium max-w-xs leading-relaxed">{alt}</p>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={className}
      />
    </div>
  );
}
