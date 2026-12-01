import { ArrowRight, ArrowUpRight, BookOpen, Building2, CalendarDays, Mail, MapPin, Target, Telescope, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EventCard } from './components/EventCard';
import { JoinForm, TRACK_INTEREST_OPTIONS } from './components/JoinForm';
import { Marquee } from './components/Marquee';
import { MediaFrame } from './components/MediaFrame';
import { ModuleModal } from './components/ModuleModal';
import { Navbar } from './components/Navbar';
import { Reveal } from './components/Reveal';
import { SectionHeader } from './components/SectionHeader';
import { TeamCard } from './components/TeamCard';
import {
  ABOUT, COMMUNITY_PILLARS, EVENTS, FOCUS_TRACKS, GCBN_IMAGES, PARTNERS, SITE, TEAM, TEAM_GROUPS,
  TICKER, WORKSHOP_MODULES, WorkshopModule,
} from './data/gcbnData';

const WORKSHOP_FILTERS = ['All Modules', 'Introductory Training', 'Track-Specific Training'] as const;
const today = () => new Date().toISOString().slice(0, 10);
const pill = 'inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition-colors';

export default function App() {
  const [filter, setFilter] = useState<(typeof WORKSHOP_FILTERS)[number]>('All Modules');
  const [selectedModule, setSelectedModule] = useState<WorkshopModule | null>(null);
  const [eventTab, setEventTab] = useState<'upcoming' | 'past'>('upcoming');
  const [goal, setGoal] = useState('Join GCBN Community');
  const [track, setTrack] = useState(TRACK_INTEREST_OPTIONS[0]);

  const modules = useMemo(() => (filter === 'All Modules' ? WORKSHOP_MODULES : WORKSHOP_MODULES.filter((m) => m.stage === filter)), [filter]);

  const { upcoming, past } = useMemo(() => {
    const t = today();
    const end = (e: (typeof EVENTS)[number]) => e.endDate ?? e.date;
    return {
      upcoming: EVENTS.filter((e) => end(e) >= t).sort((a, b) => a.date.localeCompare(b.date)),
      past: EVENTS.filter((e) => end(e) < t).sort((a, b) => b.date.localeCompare(a.date)),
    };
  }, []);
  const shownEvents = eventTab === 'upcoming' ? upcoming : past;
  const next = upcoming[0];

  const joinWith = (nextGoal?: string, nextTrack?: string) => {
    if (nextGoal) setGoal(nextGoal);
    if (nextTrack) {
      setTrack(
        nextTrack === 'Introductory Foundations' ? 'Introductory Foundations (R & Python)'
        : nextTrack === 'Emerging Tracks' ? 'Health Data Science & Emerging Tracks'
        : nextTrack
      );
    }
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
  };

  const wrap = 'mx-auto max-w-[1200px] px-6';
  const sec = 'py-20 lg:py-28';

  return (
    <div id="top" className="min-h-screen bg-white text-[#181A1F]">
      <Navbar />

      <main>
        {/* ============ HERO ============ */}
        <section className="bg-grid relative overflow-hidden bg-[#181A1F] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[#7B1626]/30 blur-3xl" />
          <div className={`${wrap} relative grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-12 lg:py-24`}>
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1D5DB]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#A3283A]" />
                Ghana · Scientific Society
              </p>
              <h1 className="mt-6 font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-bold leading-[1.02] tracking-tight [text-wrap:balance]">
                Computing the future of{' '}
                <span className="bg-[#7B1626] px-2 [box-decoration-break:clone]">life science</span>{' '}
                in Ghana.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#D1D5DB]">
                {SITE.name} nurtures talent, connects institutions and drives innovation across bioinformatics, computational biology and medicinal chemistry.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#join" className={`${pill} bg-[#7B1626] text-white hover:bg-[#A3283A]`}>Join the network <ArrowRight className="h-4 w-4" /></a>
                <a href="#events" className={`${pill} border border-white/30 text-white hover:bg-white hover:text-[#181A1F]`}>See events</a>
              </div>
              {next && (
                <a href="#events" className="mt-10 flex max-w-md items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur transition-colors hover:bg-white/10">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7B1626]"><CalendarDays className="h-5 w-5" /></span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">Next event</span>
                    <span className="block truncate text-sm font-semibold">{next.title}</span>
                    <span className="block text-xs text-[#D1D5DB]">{new Date(`${next.date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </span>
                </a>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="float relative mx-auto max-w-[420px]">
                <div aria-hidden="true" className="absolute -inset-3 rounded-3xl border border-[#7B1626]/60" />
                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <MediaFrame src={GCBN_IMAGES.hero} alt="Animated DNA double helix" title={SITE.name} className="aspect-[720/860] w-full" imgClassName="aspect-[720/860] w-full object-cover" />
                </div>
                <p className="mt-4 font-mono text-[11px] text-[#9CA3AF]">Fig. 1 — The double helix: where computation meets biology</p>
              </div>
            </div>
          </div>

          <div className="border-y border-[#A3283A] bg-[#7B1626]"><Marquee items={TICKER} /></div>
        </section>

        {/* ============ FACTS ============ */}
        <section className={`${wrap} -mt-0 py-10`}>
          <div className="grid grid-cols-1 divide-y divide-[#D1D5DB] overflow-hidden rounded-2xl border border-[#D1D5DB] bg-[#F3F4F6] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {[['01', 'Core Focus', 'Bioinformatics & Medicinal Chemistry'], ['02', 'Training', 'Introductory R/Python to Track Modules'], ['03', 'Reach', 'Peer-Led & University Chapters'], ['04', 'Training Partner', PARTNERS[0].name]].map(([n, k, v]) => (
              <div key={n} className="p-5">
                <div className="font-mono text-xs font-semibold text-[#7B1626]">{n} / {k}</div>
                <div className="mt-1.5 text-sm font-semibold text-[#181A1F]">{v}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ ABOUT ============ */}
        <section id="about" className={`${sec} bg-grid-light`}>
          <div className={wrap}>
            <Reveal><SectionHeader n="01" eyebrow="About GCBN" title="A peer-led scientific community for computational biosciences" /></Reveal>
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                {[{ i: Target, l: 'Mission', t: ABOUT.mission }, { i: Telescope, l: 'Vision', t: ABOUT.vision }].map(({ i: Icon, l, t }, k) => (
                  <Reveal key={l} delay={k * 120}>
                    <div className="h-full rounded-2xl border border-[#D1D5DB] border-t-4 border-t-[#7B1626] bg-white p-7">
                      <Icon className="h-6 w-6 text-[#7B1626]" />
                      <h3 className="mt-4 font-display text-xl font-bold">{l}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{t}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={200} className="lg:col-span-5">
                <div className="h-full rounded-2xl bg-[#181A1F] p-7 text-white">
                  <h3 className="font-display text-xl font-bold">Objectives</h3>
                  <ol className="mt-4 space-y-3 text-sm text-[#D1D5DB]">
                    {ABOUT.objectives.map((o, i) => (
                      <li key={o} className="flex items-start gap-3">
                        <span className="mt-0.5 font-mono text-xs font-semibold text-[#A3283A]">{String(i + 1).padStart(2, '0')}</span><span>{o}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ FOCUS ============ */}
        <section id="focus" className={`${sec} bg-[#F3F4F6]`}>
          <div className={wrap}>
            <Reveal><SectionHeader n="02" eyebrow="Research & Capacity" title="Two core tracks advancing computation in the biosciences" description="Structured training combined with collaborative research initiatives." /></Reveal>
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {FOCUS_TRACKS.map((t, k) => (
                <Reveal key={t.id} delay={k * 150}>
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#D1D5DB] bg-white transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(24,26,31,.45)]">
                    <div className="relative overflow-hidden bg-[#181A1F]">
                      <MediaFrame src={t.imageUrl} alt={t.imageAlt} title={t.title} className="aspect-[16/9] w-full" imgClassName="aspect-[16/9] w-full object-cover" />
                      <span className="absolute left-5 top-4 font-display text-6xl font-bold text-outline">{t.index.replace('.', '')}</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-[#7B1626]">{t.subtitle}</p>
                        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight [text-wrap:balance]">{t.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{t.summary}</p>
                        <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-5 text-sm text-[#374151]">
                          {t.capabilities.map((c) => (
                            <li key={c} className="flex items-start gap-2.5"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#7B1626]" /><span>{c}</span></li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {t.topics.map((x) => <span key={x} className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4B5563]">{x}</span>)}
                        </div>
                        <button type="button" onClick={() => joinWith('Attend Training Workshops', t.title)} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#7B1626] hover:text-[#181A1F]">
                          <span>Join this track</span><ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ EVENTS ============ */}
        <section id="events" className={`${sec} bg-white`}>
          <div className={wrap}>
            <Reveal>
              <SectionHeader n="03" eyebrow="Events & Activities" title="Workshops, seminars and community gatherings" description="Join us in person or online. Past events are archived for reference."
                action={
                  <div role="tablist" aria-label="Filter events" className="flex items-center gap-1 self-start rounded-full border border-[#D1D5DB] bg-[#F3F4F6] p-1 md:self-auto">
                    {(['upcoming', 'past'] as const).map((tab) => (
                      <button key={tab} type="button" role="tab" aria-selected={eventTab === tab} onClick={() => setEventTab(tab)}
                        className={`min-h-[36px] rounded-full px-4 py-2 text-xs font-semibold capitalize transition-colors ${eventTab === tab ? 'bg-[#7B1626] text-white' : 'text-[#4B5563] hover:text-[#181A1F]'}`}>
                        {tab} ({tab === 'upcoming' ? upcoming.length : past.length})
                      </button>
                    ))}
                  </div>
                } />
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {shownEvents.length ? shownEvents.map((e, i) => <Reveal key={e.id} delay={i * 100}><EventCard event={e} past={eventTab === 'past'} /></Reveal>) : (
                <p className="rounded-2xl border border-dashed border-[#9CA3AF] bg-[#F3F4F6] p-8 text-sm text-[#4B5563] lg:col-span-2">
                  No {eventTab} events listed right now. <a href="#contact" className="font-semibold text-[#7B1626] hover:underline">Get in touch</a> to hear about the next one.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* ============ TRAINING ============ */}
        <section id="workshops" className={`${sec} bg-[#181A1F] text-white`}>
          <div className={wrap}>
            <Reveal>
              <SectionHeader dark n="04" eyebrow="Training Pathway" title="From programming fundamentals to specialised tracks" description="Open any module to see its topics, tools and dataset focus."
                action={
                  <div role="tablist" aria-label="Filter modules by stage" className="flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
                    {WORKSHOP_FILTERS.map((f) => (
                      <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
                        className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${filter === f ? 'bg-[#7B1626] text-white' : 'text-[#D1D5DB] hover:text-white'}`}>{f}</button>
                    ))}
                  </div>
                } />
            </Reveal>

            <div className="mt-10 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
              {[['Stage 01', 'Introductory R & Python'], ['Stage 02', 'Track-specific specialisations']].map(([a, b], i) => (
                <div key={a} className="flex flex-1 items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4">
                  <span className="rounded bg-[#7B1626] px-2 py-1 font-mono text-[11px] font-semibold">{a}</span>
                  <span className="text-sm font-medium">{b}</span>
                  {i === 0 && <ArrowRight className="ml-auto hidden h-4 w-4 text-[#A3283A] md:block" />}
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {modules.map((m) => (
                <button key={m.id} type="button" onClick={() => setSelectedModule(m)} className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#22252C] p-6 text-left transition-all hover:-translate-y-1 hover:border-[#7B1626] hover:bg-[#2A1117]">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="rounded bg-[#7B1626] px-2 py-0.5 font-semibold text-white">{m.code}</span>
                      <span className="text-[#9CA3AF]">{m.level}</span>
                    </div>
                    <p className="mt-4 text-xs text-[#9CA3AF]">{m.stage} · {m.track}</p>
                    <h3 className="mt-1.5 font-display text-xl font-bold leading-snug [text-wrap:balance]">{m.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">{m.summary}</p>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-mono text-xs text-[#9CA3AF]">{m.tools.join(' · ')}</p>
                    <div className="mt-3 flex items-center justify-between text-xs font-semibold text-white">
                      <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5 text-[#A3283A]" />View syllabus</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ============ TEAM ============ */}
        <section id="team" className={`${sec} bg-grid-light bg-[#F3F4F6]`}>
          <div className={wrap}>
            <Reveal><SectionHeader n="05" eyebrow="Leadership & Team" title="The people behind GCBN" description="Scientists, educators and practitioners volunteering their expertise to grow the community." /></Reveal>
            <div className="mt-12 space-y-14">
              {TEAM_GROUPS.map((g) => {
                const members = TEAM.filter((m) => m.group === g);
                if (!members.length) return null;
                return (
                  <div key={g}>
                    <h3 className="flex items-center gap-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
                      <span>{g}</span><span aria-hidden="true" className="h-px flex-1 bg-[#D1D5DB]" />
                    </h3>
                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {members.map((m, i) => <Reveal key={m.id} delay={i * 90}><TeamCard member={m} /></Reveal>)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ COMMUNITY ============ */}
        <section id="community" className="relative overflow-hidden bg-[#3B0A14] py-20 text-white lg:py-28">
          <div className={wrap}>
            <Reveal><SectionHeader dark n="06" eyebrow="Community & Chapters" title="Built on openness, peer support and collective excellence" description="Students, researchers, educators and industry stakeholders united by computation, chemistry and bioscience." /></Reveal>
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-3xl border border-white/15 lg:col-span-5">
                <MediaFrame src={GCBN_IMAGES.community} alt="Network of connected community members" title="GCBN Community" className="aspect-[4/3] h-full w-full" imgClassName="aspect-[4/3] h-full w-full object-cover" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {COMMUNITY_PILLARS.map((p, i) => (
                  <Reveal key={p.index} delay={i * 90}>
                    <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10">
                      <div className="font-mono text-xs font-semibold text-[#D1D5DB]">{p.index}</div>
                      <h3 className="mt-2 font-display text-lg font-bold">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">{p.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-col justify-between gap-6 rounded-3xl bg-white p-7 text-[#181A1F] sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#7B1626]"><Building2 className="h-4 w-4" />Institutional chapters across Ghana</div>
                <h3 className="mt-2 font-display text-2xl font-bold">Start a community of practice on your campus</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">Collaborate locally while anchored to the national network.</p>
              </div>
              <button type="button" onClick={() => joinWith('Establish an Institutional Chapter')} className={`${pill} shrink-0 bg-[#7B1626] text-white hover:bg-[#181A1F]`}>Start a campus chapter <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </section>

        {/* ============ PARTNERS ============ */}
        <section id="partners" className={`${sec} bg-white`}>
          <div className={wrap}>
            <Reveal><SectionHeader n="07" eyebrow="Partners" title="Collaborating to build capacity" /></Reveal>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PARTNERS.map((p) => (
                <Reveal key={p.name}>
                  <div className="h-full rounded-2xl border border-[#D1D5DB] bg-[#F3F4F6] p-7">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#7B1626]"><Users className="h-4 w-4" />{p.role}</div>
                    <h3 className="mt-3 font-display text-2xl font-bold">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{p.description}</p>
                    {p.href && <a href={p.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7B1626] hover:underline">Visit website<ArrowUpRight className="h-3.5 w-3.5" /></a>}
                  </div>
                </Reveal>
              ))}
              <Reveal delay={120}>
                <div className="flex h-full flex-col justify-center rounded-2xl border-2 border-dashed border-[#9CA3AF] p-7">
                  <h3 className="font-display text-xl font-bold">Become a partner</h3>
                  <p className="mt-2 text-sm text-[#4B5563]">Interested in co-hosting a workshop or supporting open computational biosciences education in Ghana?</p>
                  <a href="#contact" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7B1626] hover:underline">Connect with GCBN<ArrowRight className="h-3.5 w-3.5" /></a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ JOIN ============ */}
        <section id="join" className={`${sec} bg-grid-light bg-[#F3F4F6]`}>
          <div className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeader n="08" eyebrow="Get Involved" title="Join the network or launch a chapter" description="Students, researchers, educators and industry stakeholders are all welcome. Register your interest and we will follow up." />
              </Reveal>
            </div>
            <div className="lg:col-span-7"><Reveal delay={120}><JoinForm goal={goal} setGoal={setGoal} track={track} setTrack={setTrack} /></Reveal></div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="bg-[#7B1626] py-16 text-white">
          <div className={`${wrap} flex flex-col justify-between gap-8 md:flex-row md:items-center`}>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/70">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl [text-wrap:balance]">Questions, collaborations or media enquiries?</h2>
            </div>
            <div className="space-y-3 text-sm">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 font-semibold underline-offset-4 hover:underline"><Mail className="h-4 w-4" />{SITE.email}</a>
              <p className="flex items-center gap-2 text-white/80"><MapPin className="h-4 w-4" />{SITE.location}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-[#181A1F] pt-16 text-[#D1D5DB]">
        <div className={`${wrap} flex flex-col items-start justify-between gap-4 pb-8 text-xs sm:flex-row sm:items-center`}>
          <div>© {new Date().getFullYear()} {SITE.name} ({SITE.short})</div>
          <div className="flex flex-wrap items-center gap-6">
            {SITE.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">{s.label}</a>)}
            <a href="#events" className="hover:text-white">Events</a>
            <a href="#team" className="hover:text-white">Team</a>
            <a href="#join" className="font-semibold text-white hover:underline">Join GCBN</a>
          </div>
        </div>
        <div aria-hidden="true" className="select-none text-center font-display text-[clamp(6rem,24vw,20rem)] font-bold leading-[0.8] tracking-tighter text-outline">GCBN</div>
      </footer>

      <ModuleModal module={selectedModule} onClose={() => setSelectedModule(null)} onRegisterInterest={(t) => joinWith('Attend Training Workshops', t)} />
    </div>
  );
}
