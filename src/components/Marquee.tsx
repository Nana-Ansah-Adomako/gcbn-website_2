export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-white">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{t}</span>
            <span className="text-white/40">ATGC</span>
          </span>
        ))}
      </div>
    </div>
  );
}
