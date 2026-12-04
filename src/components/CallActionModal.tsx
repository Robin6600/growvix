import { useEffect } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { DIRECT_TEL_LINK, DIRECT_WHATSAPP_BASE } from '../data/config';
import { UI_COPY } from '../data/content';
import type { Language } from '../types/agency';

interface CallActionModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export function CallActionModal({ isOpen, lang, onClose }: CallActionModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="call-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-2xl dark:border-[#D4AF37]/40 dark:bg-[#131822]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="call-modal-title"
              className="text-lg font-bold text-[#11151E] dark:text-white"
            >
              {UI_COPY.callModal.title[lang]}
            </h3>
            <p className="mt-1 text-xs font-medium text-neutral-600 dark:text-neutral-400">
              {UI_COPY.callModal.subtitle[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.callModal.close[lang]}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 text-neutral-700 hover:border-[#D4AF37] hover:text-[#11151E] dark:border-white/15 dark:text-neutral-300 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5">
          <div className="rounded-lg border border-[#059669]/35 bg-[#F8F7F4] p-4 dark:border-[#10B981]/35 dark:bg-[#0B0E14]">
            <p className="text-sm font-bold text-[#11151E] dark:text-white">
              {UI_COPY.callModal.optionWhatsappCall.title[lang]}
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              {UI_COPY.callModal.optionWhatsappCall.desc[lang]}
            </p>
            <a
              href={DIRECT_WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.callModal.optionWhatsappCall.cta[lang]}</span>
            </a>
          </div>

          <div className="rounded-lg border border-neutral-200 bg-[#F8F7F4] p-4 dark:border-white/10 dark:bg-[#0B0E14]">
            <p className="text-sm font-bold text-[#11151E] dark:text-white">
              {UI_COPY.callModal.optionDirectPhone.title[lang]}
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              {UI_COPY.callModal.optionDirectPhone.desc[lang]}
            </p>
            <a
              href={DIRECT_TEL_LINK}
              onClick={onClose}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#11151E] transition-colors hover:border-[#D4AF37] dark:border-white/15 dark:bg-[#131822] dark:text-white dark:hover:border-[#D4AF37]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{UI_COPY.callModal.optionDirectPhone.cta[lang]}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
