import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AGENCY_CONFIG, type Language, type PolicyItem } from '../config/agency';

interface InfoModalProps {
  policy: PolicyItem | null;
  flyerOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export function InfoModal({ policy, flyerOpen, lang, onClose }: InfoModalProps) {
  const isAr = lang === 'ar';
  const open = Boolean(policy) || flyerOpen;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      {flyerOpen ? (
        <div
          className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#D6E1EE] bg-white p-3 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
            className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0A2540] shadow-md hover:bg-[#1D4ED8] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={AGENCY_CONFIG.officialFlyerPath}
            alt="OUSSA CAR — Affiche officielle des tarifs"
            className="w-full rounded-xl object-contain"
          />
        </div>
      ) : policy ? (
        <div
          className="w-full max-w-lg rounded-2xl border border-[#D6E1EE] bg-white p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <h2 className="font-display text-2xl font-bold text-[#0A2540]">
              {isAr ? policy.labelAr : policy.labelFr}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? 'إغلاق' : 'Fermer'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F7FB] text-[#0A2540] hover:bg-[#1D4ED8] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
            {(isAr ? policy.contentAr : policy.contentFr).map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 rounded-lg bg-[#0A2540] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            {isAr ? 'إغلاق' : 'Fermer'}
          </button>
        </div>
      ) : null}
    </div>
  );
}
