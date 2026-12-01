interface Props {
  n?: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  action?: React.ReactNode;
}

export function SectionHeader({ n, eyebrow, title, description, dark, action }: Props) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className={`flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] ${dark ? 'text-[#D1D5DB]' : 'text-[#7B1626]'}`}>
          {n && <span className={`rounded px-1.5 py-0.5 ${dark ? 'bg-white/10 text-white' : 'bg-[#7B1626] text-white'}`}>{n}</span>}
          <span>{eyebrow}</span>
          <span aria-hidden="true" className={`h-px w-12 ${dark ? 'bg-white/30' : 'bg-[#7B1626]/40'}`} />
        </div>
        <h2 className={`mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem] [text-wrap:balance] ${dark ? 'text-white' : 'text-[#181A1F]'}`}>
          {title}
        </h2>
        {description && <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-[#D1D5DB]' : 'text-[#4B5563]'}`}>{description}</p>}
      </div>
      {action}
    </div>
  );
}
