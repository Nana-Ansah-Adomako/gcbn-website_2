import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({ src, alt, title, className = '', imgClassName = '' }: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3F4F6] via-[#E5E7EB] to-[#D1D5DB] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="mb-3 text-[#4B5563]">
          <rect x="3" y="5" width="30" height="26" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 24L12 16L19 22L25 17L33 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
        <span className="font-display text-sm font-semibold text-[#111827]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={imgClassName}
    />
  );
}
