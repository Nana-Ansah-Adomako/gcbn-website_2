import { ArrowRight, Check, Mail } from 'lucide-react';
import { useState } from 'react';
import { SITE } from '../data/gcbnData';

export const MEMBER_ROLES = ['Student', 'Researcher', 'Educator', 'Industry Stakeholder'] as const;
export const ENGAGEMENT_GOALS = ['Join GCBN Community', 'Attend Training Workshops', 'Establish an Institutional Chapter'] as const;
export const TRACK_INTEREST_OPTIONS = [
  'Bioinformatics & Computational Biology',
  'Computational Medicinal Chemistry',
  'Introductory Foundations (R & Python)',
  'Health Data Science & Emerging Tracks',
];

const field = 'mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF]';

interface Props {
  goal: string;
  setGoal: (v: string) => void;
  track: string;
  setTrack: (v: string) => void;
}

export function JoinForm({ goal, setGoal, track, setTrack }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [role, setRole] = useState<string>(MEMBER_ROLES[0]);
  const [notes, setNotes] = useState('');
  const [href, setHref] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[GCBN] ${goal} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nRole: ${role}\nInstitution: ${institution.trim() || 'Not specified'}\nGoal: ${goal}\nTrack Interest: ${track}\n\nNotes:\n${notes.trim() || 'None'}`
    );
    setHref(`mailto:${SITE.email}?subject=${subject}&body=${body}`);
  };

  if (href) {
    return (
      <div className="rounded-2xl border border-[#D1D5DB] bg-white p-6 shadow-[0_20px_40px_-24px_rgba(24,26,31,.35)] sm:p-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7B1626]"><Check className="h-4 w-4" /><span>Registration summary prepared</span></div>
        <h3 className="mt-3 font-display text-2xl font-bold text-[#111827]">Thank you, {name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">Your details are ready. Press the button below to send them from your email app.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={href} className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#7B1626] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5E101C]"><Mail className="h-4 w-4" /><span>Send via email app</span></a>
          <button type="button" onClick={() => { setHref(null); setName(''); setEmail(''); setInstitution(''); setNotes(''); }} className="min-h-[40px] rounded-lg border border-[#D1D5DB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#181A1F]">Submit another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-[#D1D5DB] bg-white p-6 shadow-[0_20px_40px_-24px_rgba(24,26,31,.35)] sm:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-[#374151]">Full Name
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Kwame Boateng" className={field} />
        </label>
        <label className="block text-xs font-medium text-[#374151]">Email Address
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@institution.edu.gh" className={field} />
        </label>
        <label className="block text-xs font-medium text-[#374151]">Role
          <select value={role} onChange={(e) => setRole(e.target.value)} className={field}>{MEMBER_ROLES.map((r) => <option key={r}>{r}</option>)}</select>
        </label>
        <label className="block text-xs font-medium text-[#374151]">Institution / Organization
          <input value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="University of Ghana, KNUST, UCC..." className={field} />
        </label>
        <label className="block text-xs font-medium text-[#374151]">How would you like to engage?
          <select value={goal} onChange={(e) => setGoal(e.target.value)} className={field}>{ENGAGEMENT_GOALS.map((g) => <option key={g}>{g}</option>)}</select>
        </label>
        <label className="block text-xs font-medium text-[#374151]">Primary Track Interest
          <select value={track} onChange={(e) => setTrack(e.target.value)} className={field}>{TRACK_INTEREST_OPTIONS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <label className="block text-xs font-medium text-[#374151]">Research Interests or Chapter Notes (Optional)
        <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Your background, interests, or plans for a campus chapter." className={field} />
      </label>
      <div className="flex justify-end pt-2">
        <button type="submit" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7B1626] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#5E101C]"><span>Submit registration</span><ArrowRight className="h-4 w-4" /></button>
      </div>
    </form>
  );
}
