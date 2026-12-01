import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { EventItem } from '../data/gcbnData';

const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', o);

export function EventCard({ event, past }: { event: EventItem; past: boolean }) {
  const d = new Date(`${event.date}T00:00:00`);
  const range = event.endDate
    ? `${fmt(event.date, { day: 'numeric', month: 'short' })} – ${fmt(event.endDate, { day: 'numeric', month: 'short', year: 'numeric' })}`
    : fmt(event.date, { day: 'numeric', month: 'long', year: 'numeric' });
  const link = past ? event.reportUrl : event.registerUrl;

  return (
    <article className="group flex overflow-hidden rounded-2xl border border-[#D1D5DB] bg-white transition-shadow hover:shadow-[0_12px_30px_-12px_rgba(24,26,31,.35)]">
      <div className={`flex w-24 shrink-0 flex-col items-center justify-center text-white ${past ? 'bg-[#4B5563]' : 'bg-[#7B1626]'}`} aria-hidden="true">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest opacity-80">{d.toLocaleDateString('en-GB', { month: 'short' })}</span>
        <span className="font-display text-4xl font-bold leading-none">{d.getDate()}</span>
        <span className="mt-1 font-mono text-[10px] opacity-70">{d.getFullYear()}</span>
      </div>
      <div className="min-w-0 flex-1 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
          <span className="rounded bg-[#F3F4F6] px-2 py-0.5 font-semibold text-[#7B1626]">{event.type}</span>
          <span className="rounded border border-[#D1D5DB] px-2 py-0.5 text-[#4B5563]">{event.mode}</span>
        </div>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-[#181A1F]">{event.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{event.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{range}{event.time ? ` · ${event.time}` : ''}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{event.location}</span>
        </div>
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#181A1F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7B1626]">
            <span>{past ? 'Read recap' : 'Register'}</span><ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
