import React, { useState } from 'react';

interface SafeImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  src?: string;
  alt: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'Image coming soon',
  onError,
  ...rest
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = !src || failedSrc === src;

  const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setFailedSrc(src ?? null);
    onError?.(event);
  };

  if (failed || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[#02131A] border border-[#50411E] text-center text-[#D4AF37] p-4 ${className}`}
        role="img"
        aria-label={fallbackLabel}
      >
        <span className="font-serif text-sm sm:text-base">{fallbackLabel}</span>
        <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]/70">Emahlen Suites</span>
      </div>
    );
  }

  return (
    <img
      {...rest}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
};
