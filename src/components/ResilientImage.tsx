import {useState} from 'react';
import {Gift} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#F5F3EE] p-6 text-center text-[#141824] ${aspectClassName} ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5B21B6]/10 text-[#5B21B6]">
          <Gift className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="max-w-xs text-sm font-medium text-[#141824]/80">
          {fallbackTitle || alt}
        </p>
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
