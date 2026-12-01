import { ArrowRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { WorkshopModule } from '../data/gcbnData';

interface ModuleModalProps {
  module: WorkshopModule | null;
  onClose: () => void;
  onRegisterInterest: (trackLabel: string) => void;
}

export function ModuleModal({ module, onClose, onRegisterInterest }: ModuleModalProps) {
  useEffect(() => {
    if (!module) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [module, onClose]);

  if (!module) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A1F]/80 p-4 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D1D5DB] bg-white text-[#111827] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-[#F3F4F6] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4B5563] tabular-nums">
            <span className="font-semibold text-[#7B1626]">{module.code}</span>
            <span aria-hidden="true">·</span>
            <span>{module.stage}</span>
            <span aria-hidden="true">·</span>
            <span>{module.level}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close module syllabus"
            className="inline-flex items-center justify-center rounded-lg border border-[#D1D5DB] bg-white text-[#111827] transition-colors hover:bg-[#181A1F] hover:text-white min-h-[44px] min-w-[44px]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="text-xs font-medium text-[#6B7280]">{module.track}</div>
          <h2 id="module-modal-title" className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
            {module.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#374151]">{module.summary}</p>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#111827]">Key Curriculum Areas</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                {module.keyTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B1626]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#111827]">Computational Stack</h3>
                <p className="mt-2 font-mono text-xs text-[#4B5563]">{module.tools.join(' · ')}</p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#111827]">Applied Dataset Focus</h3>
                <p className="mt-1.5 text-sm text-[#4B5563]">{module.datasetFocus}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6">
            <span className="text-xs text-[#6B7280]">Practical, accessible training designed for academic &amp; industry application</span>
            <button
              type="button"
              onClick={() => {
                onRegisterInterest(module.track);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#7B1626] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5E101C] whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Express interest in track</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
