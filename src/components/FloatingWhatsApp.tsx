import { useEffect, useRef, useState } from 'react';
import { MessageCircle, PhoneCall, X } from 'lucide-react';
import { DIRECT_WHATSAPP_BASE } from '../data/config';
import { UI_COPY } from '../data/content';
import type { Language } from '../types/agency';
import { buildWhatsAppUrl } from '../utils/pricing';

interface FloatingWhatsAppProps {
  lang: Language;
  onOpenCallModal: () => void;
}

export function FloatingWhatsApp({ lang, onOpenCallModal }: FloatingWhatsAppProps) {
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [expanded]);

  const chatUrl = buildWhatsAppUrl(
    lang === 'bn'
      ? 'আসসালামু আলাইকুম GROVIX টিম, আমি আপনাদের প্যাকেজ ও প্রোডাকশন সার্ভিস সম্পর্কে জানতে চাই।'
      : 'Hello GROVIX Team, I would like to learn more about your video production and growth packages.'
  );

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
      onMouseEnter={() => {
        if (window.matchMedia('(hover: hover)').matches) {
          setExpanded(true);
        }
      }}
      onMouseLeave={() => {
        if (window.matchMedia('(hover: hover)').matches) {
          setExpanded(false);
        }
      }}
    >
      {expanded && (
        <div className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-2.5 shadow-xl dark:border-white/15 dark:bg-[#131822]">
          <button
            type="button"
            onClick={() => {
              setExpanded(false);
              onOpenCallModal();
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.floating.call[lang]}</span>
          </button>
          <a
            href={chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setExpanded(false)}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-[#F8F7F4] px-4 py-2 text-xs font-semibold text-[#11151E] transition-colors hover:border-[#D4AF37] dark:border-white/15 dark:bg-[#0B0E14] dark:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.floating.message[lang]}</span>
          </a>
          <a
            href={DIRECT_WHATSAPP_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1 text-center font-en tabular-nums text-xs font-medium text-neutral-600 hover:text-[#9A7210] dark:text-neutral-400 dark:hover:text-[#D4AF37]"
          >
            01764713206
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-label={UI_COPY.floating.toggleLabel[lang]}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#059669] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] dark:bg-[#10B981] dark:text-[#061812]"
      >
        {expanded ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
