import { Linkedin, Mail } from 'lucide-react';
import { TeamMember } from '../data/gcbnData';
import { MediaFrame } from './MediaFrame';

const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#D1D5DB] bg-white transition-all hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(24,26,31,.4)]">
      <div className="bg-grid relative flex h-36 items-center justify-center bg-[#181A1F]">
        {member.photo ? (
          <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#7B1626]">
            <MediaFrame src={member.photo} alt={`Portrait of ${member.name}`} title={initials(member.name)} className="h-full w-full" imgClassName="h-full w-full object-cover" />
          </div>
        ) : (
          <div aria-hidden="true" className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#7B1626] bg-[#7B1626]/20 font-display text-3xl font-bold text-white">
            {initials(member.name)}
          </div>
        )}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#7B1626] transition-transform duration-300 group-hover:scale-x-100" />
      </div>
      <div className="p-5">
        <h4 className="font-display text-lg font-bold text-[#181A1F]">{member.name}</h4>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#7B1626]">{member.role}</p>
        <p className="mt-0.5 text-xs text-[#6B7280]">{member.affiliation}</p>
        {member.bio && <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{member.bio}</p>}
        {(member.email || member.linkedin || member.orcid) && (
          <div className="mt-4 flex items-center gap-3 border-t border-[#E5E7EB] pt-3 text-[#4B5563]">
            {member.email && <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className="hover:text-[#7B1626]"><Mail className="h-4 w-4" /></a>}
            {member.linkedin && <a href={member.linkedin} target="_blank" rel="noreferrer" aria-label={`${member.name} on LinkedIn`} className="hover:text-[#7B1626]"><Linkedin className="h-4 w-4" /></a>}
            {member.orcid && <a href={member.orcid} target="_blank" rel="noreferrer" className="font-mono text-xs font-semibold hover:text-[#7B1626]">ORCID</a>}
          </div>
        )}
      </div>
    </article>
  );
}
