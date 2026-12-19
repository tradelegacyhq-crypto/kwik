import { useEffect } from 'react';
import { X } from 'lucide-react';
import { POLICY_DOCUMENTS, type PolicyKey } from '../constants/referral';

interface PolicyModalProps {
  activePolicy: PolicyKey | null;
  onClose: () => void;
}

export function PolicyModal({ activePolicy, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!activePolicy) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePolicy, onClose]);

  if (!activePolicy) {
    return null;
  }

  const doc = POLICY_DOCUMENTS[activePolicy];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05080D]/80 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-7 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2
              id="policy-modal-title"
              className="text-xl font-semibold tracking-tight text-slate-50"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400">{doc.updated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0064E0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 max-h-[60vh] space-y-5 overflow-y-auto pr-1">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-sm font-semibold text-slate-100">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#0064E0] px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0052B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0064E0] whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
