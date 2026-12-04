import { useState } from 'react';
import { Calculator, Check, Compass, MessageCircle } from 'lucide-react';
import { PACKAGES, UI_COPY } from '../data/content';
import type { Language, PackageItem } from '../types/agency';
import { buildPackageWhatsAppUrl, formatBDT } from '../utils/pricing';

interface PackagesSectionProps {
  lang: Language;
  selectedEstimatorPackageId: string | null;
  onSelectForEstimator: (packageId: string) => void;
}

type PackageFilterTab = 'all' | 'temporary' | 'monthly';

export function PackagesSection({
  lang,
  selectedEstimatorPackageId,
  onSelectForEstimator,
}: PackagesSectionProps) {
  const [activeTab, setActiveTab] = useState<PackageFilterTab>('all');

  const temporaryPackages = PACKAGES.filter((pkg) => pkg.category === 'temporary');
  const monthlyPackages = PACKAGES.filter((pkg) => pkg.category === 'monthly');

  const renderCard = (pkg: PackageItem) => {
    const isFeatured = Boolean(pkg.featured);
    const isSelectedInEstimator = selectedEstimatorPackageId === pkg.id;
    const whatsappHref = buildPackageWhatsAppUrl(pkg, lang);

    return (
      <article
        key={pkg.id}
        className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-150 ${
          isFeatured
            ? 'border-[#D4AF37] bg-white dark:border-[#D4AF37]/75 dark:bg-[#161C28]'
            : 'border-neutral-200 bg-white dark:border-white/10 dark:bg-[#131822]'
        }`}
      >
        <div>
          {/* Clean unboxed metadata header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-neutral-600 dark:text-neutral-400">{pkg.subtitle[lang]}</span>
            {isFeatured && pkg.featuredLabel && (
              <span className="text-[#9A7210] dark:text-[#D4AF37]">
                ★ {pkg.featuredLabel[lang]}
              </span>
            )}
          </div>

          <h4 className="mt-2.5 text-xl font-bold text-[#11151E] dark:text-white">
            {pkg.name[lang]}
          </h4>

          {/* Tabular Price Display */}
          <div className="mt-4 flex flex-wrap items-baseline gap-2 border-b border-neutral-200/80 pb-4 dark:border-white/10">
            <span className="tabular-nums text-2xl font-extrabold tracking-tight text-[#11151E] sm:text-3xl dark:text-white">
              {formatBDT(pkg.price, lang)}
            </span>
            <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
              {pkg.billingCycle[lang]}
            </span>
          </div>

          <p className="mt-3 text-xs font-medium text-neutral-600 dark:text-neutral-400">
            {pkg.durationOrCadence[lang]}
          </p>

          {/* Embedded Business Thinking & Strategy Highlight */}
          <div className="mt-4 rounded-lg border border-[#D4AF37]/30 bg-[#F8F7F4] p-3.5 dark:border-[#D4AF37]/25 dark:bg-[#0B0E14]/70">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#9A7210] dark:text-[#D4AF37]">
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.packages.strategyBadgeTitle[lang]}</span>
            </div>
            <p className="mt-1.5 text-xs text-neutral-700 dark:text-neutral-300">
              {pkg.strategyIncluded[lang]}
            </p>
          </div>

          {/* Deliverables List */}
          <ul className="mt-5 space-y-2.5">
            {pkg.deliverables[lang].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-neutral-800 dark:text-neutral-200"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-neutral-200/80 pt-4 text-xs text-neutral-600 dark:border-white/10 dark:text-neutral-400">
            {pkg.idealFor[lang]}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
              isFeatured
                ? 'bg-[#059669] text-white hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]'
                : 'bg-[#11151E] text-white hover:bg-neutral-800 dark:bg-white dark:text-[#0B0E14] dark:hover:bg-neutral-200'
            }`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.packages.bookCta[lang]}</span>
          </a>

          <button
            type="button"
            onClick={() => onSelectForEstimator(pkg.id)}
            className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
              isSelectedInEstimator
                ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#9A7210] dark:text-[#D4AF37]'
                : 'border-neutral-300 bg-transparent text-neutral-700 hover:border-[#D4AF37] hover:text-[#11151E] dark:border-white/15 dark:text-neutral-300 dark:hover:border-[#D4AF37] dark:hover:text-white'
            }`}
          >
            <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isSelectedInEstimator
                ? UI_COPY.packages.selectedInEstimator[lang]
                : UI_COPY.packages.addToEstimator[lang]}
            </span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      id="packages"
      className="scroll-mt-20 border-b border-neutral-200/80 py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#9A7210] dark:text-[#D4AF37]">
            {UI_COPY.packages.kicker[lang]}
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-tight text-[#11151E] dark:text-[#F4F6FA]">
            {UI_COPY.packages.title[lang]}
          </h2>
          <p className="mt-4 text-base text-neutral-700 dark:text-neutral-300">
            {UI_COPY.packages.subtitle[lang]}
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'bn' ? 'প্যাকেজ ক্যাটাগরি' : 'Package Categories'}
          className="mt-7 flex w-full flex-wrap gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 sm:inline-flex sm:w-auto dark:border-white/10 dark:bg-[#131822]"
        >
          {(['all', 'temporary', 'monthly'] as const).map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={activeTab === tabKey}
              onClick={() => setActiveTab(tabKey)}
              className={`min-h-[44px] flex-1 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:min-h-[40px] sm:flex-none sm:px-4 sm:text-sm ${
                activeTab === tabKey
                  ? 'bg-[#11151E] text-white dark:bg-[#D4AF37] dark:text-[#0B0E14]'
                  : 'text-neutral-700 hover:text-[#11151E] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              {UI_COPY.packages.tabs[tabKey][lang]}
            </button>
          ))}
        </div>

        {/* Category A: Short-Term & Temporary Packages */}
        {(activeTab === 'all' || activeTab === 'temporary') && (
          <div className="mt-12">
            <div className="border-b border-neutral-200/80 pb-4 dark:border-white/10">
              <h3 className="text-lg font-bold text-[#11151E] sm:text-xl dark:text-white">
                {UI_COPY.packages.tempSectionHeading[lang]}
              </h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {UI_COPY.packages.tempSectionNote[lang]}
              </p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {temporaryPackages.map(renderCard)}
            </div>
          </div>
        )}

        {/* Category B: Monthly Business Growth Packages */}
        {(activeTab === 'all' || activeTab === 'monthly') && (
          <div className="mt-14">
            <div className="border-b border-neutral-200/80 pb-4 dark:border-white/10">
              <h3 className="text-lg font-bold text-[#11151E] sm:text-xl dark:text-white">
                {UI_COPY.packages.monthlySectionHeading[lang]}
              </h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {UI_COPY.packages.monthlySectionNote[lang]}
              </p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {monthlyPackages.map(renderCard)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
