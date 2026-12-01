export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#7B1626" />
      <path d="M20 8 C 44 22, 20 42, 44 56" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 8 C 20 22, 44 42, 20 56" fill="none" stroke="#D1D5DB" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
