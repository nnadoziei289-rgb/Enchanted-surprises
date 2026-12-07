import {useState} from 'react';
import {Gift} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  fallbackTitle,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#F5F3EE] p-6 text-center text-[#141824] ${aspectClassName} ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#5B21B6]/10 text-[#5B21B6]">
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
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
