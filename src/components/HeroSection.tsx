import { useState } from 'react';
import { ArrowDownRight, Film, MessageCircle, PhoneCall } from 'lucide-react';
import { AGENCY_IMAGES, FACEBOOK_PAGE_URL } from '../data/config';
import { UI_COPY } from '../data/content';
import type { Language } from '../types/agency';
import { buildWhatsAppUrl } from '../utils/pricing';

interface HeroSectionProps {
  lang: Language;
  onOpenCallModal: () => void;
}

export function HeroSection({ lang, onOpenCallModal }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const directMessageUrl = buildWhatsAppUrl(
    lang === 'bn'
      ? 'আসসালামু আলাইকুম GROVIX টিম, আমি আমাদের ব্যবসার ভিডিও প্রোডাকশন ও গ্রোথ সার্ভিস সম্পর্কে জানতে চাই।'
      : 'Hello GROVIX Team, I would like to discuss video production and business growth services for our organization.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-neutral-200/80 pt-8 pb-12 sm:pt-11 sm:pb-16 dark:border-white/10"
    >
      {/* Subtle architectural ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_60%),radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.08),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.14),transparent_58%),radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.10),transparent_52%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split-Editorial 2-Column Hero */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-[#9A7210] dark:text-[#D4AF37]">
              {UI_COPY.hero.eyebrow[lang]}
            </p>

            <h1 className="mt-3 max-w-2xl text-[clamp(1.95rem,3.15vw,2.95rem)] font-bold tracking-tight text-[#11151E] dark:text-[#F4F6FA]">
              {UI_COPY.hero.headline[lang]}
            </h1>

            <p className="mt-4 max-w-2xl text-base text-neutral-700 sm:text-[17px] dark:text-neutral-300">
              {UI_COPY.hero.subheadline[lang]}
            </p>

            {/* Clear CTA Hierarchy */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onOpenCallModal}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] sm:min-h-[44px] sm:w-auto dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.hero.primaryCallCta[lang]}</span>
              </button>

              <a
                href={directMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-[#11151E] transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#9A7210] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:min-h-[44px] sm:w-auto dark:border-white/15 dark:bg-[#131822] dark:text-white dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.hero.primaryMsgCta[lang]}</span>
              </a>

              <a
                href="#packages"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2.5 text-sm font-semibold text-neutral-800 underline decoration-[#D4AF37]/70 underline-offset-8 transition-colors duration-150 hover:text-[#9A7210] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] sm:justify-start dark:text-neutral-200 dark:hover:text-[#D4AF37]"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Official Social & Hotline Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-200/90 pt-4 text-xs font-medium text-neutral-600 dark:border-white/10 dark:text-neutral-400">
              <span>{UI_COPY.hero.socialLabel[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-en tabular-nums text-neutral-900 dark:text-neutral-200">
                Hotline &amp; WhatsApp: 01764713206
              </span>
              <span aria-hidden="true">·</span>
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#11151E] transition-colors hover:text-[#9A7210] dark:text-neutral-200 dark:hover:text-[#D4AF37]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                </svg>
                <span>{UI_COPY.hero.facebookCta[lang]}</span>
              </a>
            </div>
          </div>

          {/* Right Cinema Editorial Media Frame */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-xl border border-neutral-200 bg-[#131822] sm:min-h-[340px] dark:border-[#D4AF37]/25">
              {!imageFailed ? (
                <img
                  src={AGENCY_IMAGES.heroStudio}
                  alt={
                    lang === 'bn'
                      ? 'GROVIX সিনেমা-গ্রেড ভিডিও প্রোডাকশন স্টুডিও ও ক্যামেরা সেটআপ'
                      : 'GROVIX cinema-grade commercial film production studio and camera rig'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#131822] via-[#1B2230] to-[#0B0E14] p-8 text-center">
                  <Film className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                  <p className="mt-4 font-en text-lg font-bold tracking-tight text-white">
                    GROVIX PRODUCTION STUDIO
                  </p>
                </div>
              )}

              {/* Measured bottom contrast scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0E14]/92 via-[#0B0E14]/55 to-transparent p-5 pt-14">
                <p className="text-xs font-medium text-[#D4AF37]">
                  {UI_COPY.hero.studioCaption[lang]}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {lang === 'bn'
                    ? 'বিজনেস থিঙ্কিং + সিনেমাটোগ্রাফি + কনভার্শন গ্রোথ'
                    : 'Business Psychology + Cinematography + Conversion Growth'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3 Key Metric Row Directly Below Split */}
        <div className="mt-9 grid gap-4 border-t border-neutral-200/90 pt-6 sm:grid-cols-3 sm:gap-5 dark:border-white/10">
          {UI_COPY.hero.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-neutral-200/90 bg-white p-5 transition-colors duration-150 dark:border-white/10 dark:bg-[#131822]"
            >
              <p className="tabular-nums text-2xl font-extrabold tracking-tight text-[#9A7210] sm:text-[26px] dark:text-[#D4AF37]">
                {metric.value[lang]}
              </p>
              <p className="mt-1.5 text-sm text-neutral-700 dark:text-neutral-300">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
