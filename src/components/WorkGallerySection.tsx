import { useState } from 'react';
import { ExternalLink, Film, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DRIVE_URL } from '../data/config';
import { TRUSTED_CLIENTS, UI_COPY, WORK_CATEGORIES, WORK_ITEMS } from '../data/content';
import type { Language, WorkCategory } from '../types/agency';

interface WorkGallerySectionProps {
  lang: Language;
}

export function WorkGallerySection({ lang }: WorkGallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    activeFilter === 'all'
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-b border-neutral-200/80 py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Portfolio Drive CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#9A7210] dark:text-[#D4AF37]">
              {UI_COPY.gallery.kicker[lang]}
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-tight text-[#11151E] dark:text-[#F4F6FA]">
              {UI_COPY.gallery.title[lang]}
            </h2>
            <p className="mt-4 text-base text-neutral-700 dark:text-neutral-300">
              {UI_COPY.gallery.subtitle[lang]}
            </p>
          </div>

          <a
            href={PORTFOLIO_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#D4AF37] bg-white px-5 py-3 text-sm font-semibold text-[#11151E] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#0B0E14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:min-h-[44px] sm:w-auto lg:self-end dark:bg-[#131822] dark:text-[#D4AF37] dark:hover:bg-[#D4AF37] dark:hover:text-[#0B0E14]"
          >
            <span>{UI_COPY.gallery.driveCta[lang]}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Filterable Gallery Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'bn' ? 'কাজের ক্যাটাগরি ফিল্টার' : 'Filter work gallery'}
          className="mt-8 flex w-full flex-wrap gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 sm:inline-flex sm:w-auto dark:border-white/10 dark:bg-[#131822]"
        >
          {WORK_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`min-h-[44px] flex-1 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:min-h-[40px] sm:flex-none sm:text-sm ${
                activeFilter === category.id
                  ? 'bg-[#11151E] text-white dark:bg-[#D4AF37] dark:text-[#0B0E14]'
                  : 'text-neutral-700 hover:text-[#11151E] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              {category.label[lang]}
            </button>
          ))}
        </div>

        {/* Showcase Cards Grid */}
        <div
          data-testid="work-gallery-grid"
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item) => {
            const isBroken = Boolean(failedImages[item.id]);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors duration-150 hover:border-[#D4AF37]/60 dark:border-white/10 dark:bg-[#131822] dark:hover:border-[#D4AF37]/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#131822]">
                  {!isBroken ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt[lang]}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131822] to-[#0B0E14] p-6 text-center">
                      <Film className="h-8 w-8 text-[#D4AF37]" aria-hidden="true" />
                      <p className="mt-2 text-xs font-semibold text-neutral-300">
                        {item.sector[lang]}
                      </p>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-3">
                    <p className="text-xs font-medium text-[#D4AF37]">{item.format[lang]}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      {item.sector[lang]}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[#11151E] dark:text-white">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
                      {item.summary[lang]}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-neutral-200/80 pt-3 text-xs font-semibold text-[#059669] dark:border-white/10 dark:text-[#10B981]">
                    {item.outcome[lang]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Trusted Clients Grid */}
        <div className="mt-16 border-t border-neutral-200/80 pt-14 dark:border-white/10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-[#11151E] sm:text-2xl dark:text-white">
              {UI_COPY.gallery.clientsHeading[lang]}
            </h3>
            <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
              {lang === 'bn'
                ? 'পাবনার শীর্ষস্থানীয় প্রতিষ্ঠান ও ব্র্যান্ডসমূহ'
                : 'Leading institutions and brands across Pabna'}
            </p>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {TRUSTED_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#131822]"
              >
                <p className="text-base font-bold text-[#11151E] dark:text-white">{client.name}</p>
                <p className="mt-1 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  {client.sector[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Transparent Rules & Payment Policy */}
        <div className="mt-16 rounded-xl border border-[#D4AF37]/40 bg-white p-6 sm:p-8 dark:border-[#D4AF37]/35 dark:bg-[#131822]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#9A7210] dark:text-[#D4AF37]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.gallery.rulesHeading[lang]}</span>
              </div>
              <p className="mt-2 max-w-3xl text-lg font-bold text-[#11151E] sm:text-xl dark:text-white">
                {UI_COPY.gallery.paymentHighlight[lang]}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 border-t border-neutral-200/80 pt-6 md:grid-cols-3 dark:border-white/10">
            {UI_COPY.gallery.commitments[lang].map((rule, idx) => (
              <div key={idx}>
                <h4 className="text-sm font-bold text-[#11151E] dark:text-white">{rule.title}</h4>
                <p className="mt-1.5 text-sm text-neutral-700 dark:text-neutral-300">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
