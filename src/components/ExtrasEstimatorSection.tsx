import { MessageCircle, Minus, Plus, RotateCcw } from 'lucide-react';
import { EXTRA_SERVICES, PACKAGES, UI_COPY } from '../data/content';
import type { EstimatorSelection, Language } from '../types/agency';
import {
  buildEstimatorWhatsAppUrl,
  calculateEstimate,
  formatBDT,
  formatBDTRange,
  toBengaliDigits,
} from '../utils/pricing';

interface ExtrasEstimatorSectionProps {
  lang: Language;
  selection: EstimatorSelection;
  onChangeSelection: (next: EstimatorSelection) => void;
}

export function ExtrasEstimatorSection({
  lang,
  selection,
  onChangeSelection,
}: ExtrasEstimatorSectionProps) {
  const summary = calculateEstimate(selection, lang);
  const whatsappUrl = buildEstimatorWhatsAppUrl(summary, lang);

  const toggleExtra = (id: string) => {
    const exists = selection.selectedExtraIds.includes(id);
    const nextExtras = exists
      ? selection.selectedExtraIds.filter((item) => item !== id)
      : [...selection.selectedExtraIds, id];
    onChangeSelection({
      ...selection,
      selectedExtraIds: nextExtras,
    });
  };

  const updateQty = (field: 'extraReelsQty' | 'extraGraphicsQty', delta: number) => {
    const current = selection[field];
    const nextValue = Math.max(1, Math.min(50, current + delta));
    onChangeSelection({
      ...selection,
      [field]: nextValue,
    });
  };

  const handleReset = () => {
    onChangeSelection({
      basePackageId: null,
      selectedExtraIds: [],
      extraReelsQty: 2,
      extraGraphicsQty: 4,
    });
  };

  const tempPackages = PACKAGES.filter((p) => p.category === 'temporary');
  const monthlyPackages = PACKAGES.filter((p) => p.category === 'monthly');

  return (
    <section
      id="extras"
      className="scroll-mt-20 border-b border-neutral-200/80 py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#9A7210] dark:text-[#D4AF37]">
            {UI_COPY.extras.kicker[lang]}
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-tight text-[#11151E] dark:text-[#F4F6FA]">
            {UI_COPY.extras.title[lang]}
          </h2>
          <p className="mt-4 text-base text-neutral-700 dark:text-neutral-300">
            {UI_COPY.extras.subtitle[lang]}
          </p>
        </div>

        {/* Transparent Extra Services Rate Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXTRA_SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 dark:border-white/10 dark:bg-[#131822]"
            >
              <div>
                <h3 className="text-base font-bold text-[#11151E] dark:text-white">
                  {service.name[lang]}
                </h3>
                <p className="mt-1.5 tabular-nums text-sm font-bold text-[#9A7210] dark:text-[#D4AF37]">
                  {service.rateLabel[lang]}
                </p>
                <p className="mt-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                  {service.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Package + Extra Demand Estimator */}
        <div
          data-testid="interactive-estimator"
          className="mt-12 rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-[#D4AF37]/30 dark:bg-[#131822]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/80 pb-5 dark:border-white/10">
            <h3 className="text-xl font-bold text-[#11151E] dark:text-white">
              {UI_COPY.extras.estimatorTitle[lang]}
            </h3>
            {!summary.isEmpty && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-[#D4AF37] hover:text-[#11151E] dark:border-white/15 dark:text-neutral-300 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{UI_COPY.extras.resetCta[lang]}</span>
              </button>
            )}
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            {/* Mobile Quick Live Total Strip (jumps straight to summary below) */}
            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#D4AF37]/35 bg-[#F8F7F4] px-4 py-3 lg:hidden dark:border-[#D4AF37]/30 dark:bg-[#0B0E14]">
              <div>
                <p className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400">
                  {UI_COPY.extras.totalLabel[lang]}
                </p>
                <p className="tabular-nums text-base font-extrabold text-[#9A7210] dark:text-[#D4AF37]">
                  {summary.isEmpty
                    ? formatBDT(0, lang)
                    : summary.minTotal === 0 && summary.maxTotal === 0
                      ? lang === 'bn'
                        ? 'কাস্টম কোটেশন'
                        : 'Custom Quotation'
                      : formatBDTRange(summary.minTotal, summary.maxTotal, lang)}
                </p>
              </div>
              <a
                href="#estimator-summary-panel"
                className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg bg-[#11151E] px-3.5 py-2 text-xs font-semibold text-white dark:bg-[#D4AF37] dark:text-[#0B0E14]"
              >
                {lang === 'bn' ? 'সারসংক্ষেপ দেখুন ↓' : 'View Summary ↓'}
              </a>
            </div>

            {/* Left Configurator Controls */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <label
                  htmlFor="estimator-base-package"
                  className="block text-sm font-bold text-[#11151E] dark:text-white"
                >
                  {UI_COPY.extras.basePackageLabel[lang]}
                </label>
                <select
                  id="estimator-base-package"
                  value={selection.basePackageId ?? ''}
                  onChange={(e) =>
                    onChangeSelection({
                      ...selection,
                      basePackageId: e.target.value || null,
                    })
                  }
                  className="mt-2.5 min-h-[48px] w-full rounded-lg border border-neutral-300 bg-[#F8F7F4] px-4 py-3 text-base font-medium text-[#11151E] transition-colors focus:border-[#D4AF37] focus:outline-none sm:min-h-[44px] sm:text-sm dark:border-white/15 dark:bg-[#0B0E14] dark:text-white"
                >
                  <option value="">{UI_COPY.extras.noBasePackage[lang]}</option>
                  <optgroup
                    label={
                      lang === 'bn'
                        ? 'শর্ট-টার্ম ও টেম্পোরারি প্যাকেজ (১–৩ দিন)'
                        : 'Short-Term & Temporary Packages (1–3 Days)'
                    }
                  >
                    {tempPackages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name[lang]} — {formatBDT(pkg.price, lang)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup
                    label={
                      lang === 'bn'
                        ? 'মান্থলি বিজনেস গ্রোথ প্যাকেজ (৩০হাজার – ২লক্ষ)'
                        : 'Monthly Business Growth Retainers (30K – 200K BDT)'
                    }
                  >
                    {monthlyPackages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name[lang]} — {formatBDT(pkg.price, lang)} {pkg.billingCycle[lang]}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <p className="text-sm font-bold text-[#11151E] dark:text-white">
                  {UI_COPY.extras.extraSelectLabel[lang]}
                </p>
                <div className="mt-3 space-y-2.5">
                  {EXTRA_SERVICES.map((service) => {
                    const checked = selection.selectedExtraIds.includes(service.id);
                    const isUnitService = service.pricingModel === 'per_unit';
                    const qtyField =
                      service.id === 'extra-reels' ? 'extraReelsQty' : 'extraGraphicsQty';
                    const qtyValue = selection[qtyField];

                    return (
                      <div
                        key={service.id}
                        className={`rounded-lg border p-4 transition-colors duration-150 ${
                          checked
                            ? 'border-[#D4AF37] bg-[#F8F7F4] dark:border-[#D4AF37]/70 dark:bg-[#0B0E14]/90'
                            : 'border-neutral-200 bg-transparent dark:border-white/10'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <label className="flex min-h-[36px] flex-1 cursor-pointer items-start gap-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleExtra(service.id)}
                              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#059669] dark:accent-[#10B981]"
                            />
                            <span className="flex flex-col">
                              <span className="text-sm font-semibold text-[#11151E] dark:text-white">
                                {service.name[lang]}
                              </span>
                              <span className="tabular-nums text-xs font-medium text-neutral-600 dark:text-neutral-400">
                                {service.rateLabel[lang]}
                              </span>
                            </span>
                          </label>

                          {checked && isUnitService && (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateQty(qtyField, -1)}
                                aria-label={
                                  lang === 'bn'
                                    ? `${service.name.bn} সংখ্যা কমান`
                                    : `Decrease ${service.name.en} quantity`
                                }
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-neutral-300 bg-white text-neutral-800 hover:border-[#D4AF37] sm:h-9 sm:w-9 dark:border-white/15 dark:bg-[#131822] dark:text-white"
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="min-w-[2.2rem] text-center tabular-nums text-sm font-bold text-[#11151E] dark:text-white">
                                {lang === 'bn' ? toBengaliDigits(String(qtyValue)) : qtyValue}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(qtyField, 1)}
                                aria-label={
                                  lang === 'bn'
                                    ? `${service.name.bn} সংখ্যা বাড়ান`
                                    : `Increase ${service.name.en} quantity`
                                }
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-neutral-300 bg-white text-neutral-800 hover:border-[#D4AF37] sm:h-9 sm:w-9 dark:border-white/15 dark:bg-[#131822] dark:text-white"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Itemized Summary */}
            <div id="estimator-summary-panel" className="scroll-mt-24 lg:col-span-5">
              <div className="sticky top-24 rounded-xl border border-neutral-200 bg-[#F8F7F4] p-6 dark:border-white/10 dark:bg-[#0B0E14]">
                <h4 className="text-base font-bold text-[#11151E] dark:text-white">
                  {UI_COPY.extras.summaryTitle[lang]}
                </h4>

                {summary.isEmpty ? (
                  <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {UI_COPY.extras.emptySummary[lang]}
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-neutral-200/80 dark:divide-white/10">
                    {summary.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start justify-between gap-4 py-3 text-sm"
                      >
                        <span className="font-medium text-neutral-800 dark:text-neutral-200">
                          {item.label}
                        </span>
                        <span className="shrink-0 text-right tabular-nums font-semibold text-[#11151E] dark:text-white">
                          {item.priceDisplay}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 border-t border-neutral-300/80 pt-5 dark:border-white/15">
                  <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                    {UI_COPY.extras.totalLabel[lang]}
                  </p>
                  <p
                    data-testid="estimator-total"
                    className="mt-1 tabular-nums text-2xl font-extrabold tracking-tight text-[#9A7210] dark:text-[#D4AF37]"
                  >
                    {summary.isEmpty
                      ? formatBDT(0, lang)
                      : summary.minTotal === 0 && summary.maxTotal === 0
                        ? lang === 'bn'
                          ? 'কাস্টম কোটেশন'
                          : 'Custom Quotation'
                        : formatBDTRange(summary.minTotal, summary.maxTotal, lang)}
                  </p>
                  {summary.hasCustomQuoteItem && (
                    <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
                      {UI_COPY.extras.customNote[lang]}
                    </p>
                  )}
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.extras.sendQuoteCta[lang]}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
