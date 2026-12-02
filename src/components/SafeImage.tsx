import React, { useState } from 'react';
import { Car } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);
  const imageSrc = src.startsWith('/src/assets/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E8E9EC] via-[#F1F1F2] to-[#DCE2EA] dark:from-[#23252A] dark:via-[#1B1C20] dark:to-[#282D36] text-[#6E6E73] dark:text-[#A4A6AE] p-6 ${className}`}
      >
        <Car className="w-10 h-10 mb-2 opacity-60" strokeWidth={1.3} />
        <span className="text-xs font-mono-tech uppercase tracking-widest text-center">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
