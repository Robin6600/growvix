import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { BLUEPRINT_STEPS, COMPARISON_ROWS, SECTOR_MATRIX, UI_COPY } from '../data/content';
import type { Language } from '../types/agency';

interface PhilosophySectionProps {
  lang: Language;
}

export function PhilosophySection({ lang }: PhilosophySectionProps) {
  const [activeTab, setActiveTab] = useState<'comparison' | 'sectors'>('comparison');

  return (
    <section
      id="philosophy"
      className="scroll-mt-20 border-b border-neutral-200/80 py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#9A7210] dark:text-[#D4AF37]">
            {UI_COPY.philosophy.kicker[lang]}
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-tight text-[#11151E] dark:text-[#F4F6FA]">
            {UI_COPY.philosophy.title[lang]}
          </h2>
          <p className="mt-4 text-base text-neutral-700 sm:text-lg dark:text-neutral-300">
            {UI_COPY.philosophy.lead[lang]}
          </p>
        </div>

        {/* Contrast Block: Why 90% of Ordinary Videos Fail vs GROVIX Approach */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#131822]">
            <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
              {lang === 'bn' ? 'সাধারণ প্রোডাকশন বনাম বাস্তবতা' : 'Ordinary Video Trap'}
            </p>
            <h3 className="mt-2 text-lg font-bold text-[#11151E] dark:text-white">
              {UI_COPY.philosophy.failBoxTitle[lang]}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {UI_COPY.philosophy.failPoints[lang].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300"
                >
                  <X
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#D4AF37]/45 bg-white p-6 sm:p-8 dark:border-[#D4AF37]/35 dark:bg-[#131822]">
            <p className="text-xs font-semibold text-[#059669] dark:text-[#10B981]">
              {lang === 'bn' ? 'GROVIX বিজনেস-ফার্স্ট ইঞ্জিনিয়ারিং' : 'GROVIX Growth Engineering'}
            </p>
            <h3 className="mt-2 text-lg font-bold text-[#11151E] dark:text-white">
              {lang === 'bn'
                ? 'ক্রেতার বিশ্বাস ও সেলস-কেন্দ্রিক ভিজ্যুয়াল আর্কিটেকচার'
                : 'Trust-First Visual Architecture Built for Conversion'}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {UI_COPY.philosophy.grovixPoints[lang].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-neutral-800 dark:text-neutral-200"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Step Growth Blueprint */}
        <div className="mt-14">
          <h3 className="text-xl font-bold text-[#11151E] sm:text-2xl dark:text-white">
            {UI_COPY.philosophy.blueprintHeading[lang]}
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {BLUEPRINT_STEPS.map((step) => (
              <article
                key={step.number}
                className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-[#131822]"
              >
                <span className="font-en tabular-nums text-2xl font-extrabold text-[#9A7210] dark:text-[#D4AF37]">
                  {step.number}.
                </span>
                <h4 className="mt-3 text-base font-bold text-[#11151E] dark:text-white">
                  {step.title[lang]}
                </h4>
                <p className="mt-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                  {step.description[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Comparison & Sector Growth Matrix Tabs */}
        <div className="mt-16">
          <div
            role="tablist"
            aria-label={lang === 'bn' ? 'তুলনা ও সেক্টর ম্যাট্রিক্স' : 'Comparison and Sector Matrix'}
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 dark:border-white/10 dark:bg-[#131822]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'comparison'}
              onClick={() => setActiveTab('comparison')}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                activeTab === 'comparison'
                  ? 'bg-[#11151E] text-white dark:bg-[#D4AF37] dark:text-[#0B0E14]'
                  : 'text-neutral-700 hover:text-[#11151E] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              {UI_COPY.philosophy.comparisonTab[lang]}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'sectors'}
              onClick={() => setActiveTab('sectors')}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                activeTab === 'sectors'
                  ? 'bg-[#11151E] text-white dark:bg-[#D4AF37] dark:text-[#0B0E14]'
                  : 'text-neutral-700 hover:text-[#11151E] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              {UI_COPY.philosophy.sectorTab[lang]}
            </button>
          </div>

          {activeTab === 'comparison' ? (
            <div role="tabpanel" className="mt-6">
              {/* Mobile stacked comparison cards (zero horizontal scrolling) */}
              <div className="space-y-4 md:hidden">
                {COMPARISON_ROWS.map((row, index) => (
                  <article
                    key={index}
                    className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-white/10 dark:bg-[#131822]"
                  >
                    <h4 className="text-base font-bold text-[#11151E] dark:text-white">
                      {row.criterion[lang]}
                    </h4>
                    <dl className="mt-3.5 space-y-3 text-sm">
                      <div className="rounded-lg border border-neutral-200/80 bg-[#F8F7F4] p-3 dark:border-white/10 dark:bg-[#0B0E14]/70">
                        <dt className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                          {UI_COPY.philosophy.comparisonHeaders.inHouse[lang]}
                        </dt>
                        <dd className="mt-1 text-neutral-700 dark:text-neutral-300">
                          {row.inHouse[lang]}
                        </dd>
                      </div>
                      <div className="rounded-lg border border-[#059669]/35 bg-[#059669]/[0.05] p-3 dark:border-[#10B981]/35 dark:bg-[#10B981]/[0.06]">
                        <dt className="text-xs font-bold text-[#059669] dark:text-[#10B981]">
                          {UI_COPY.philosophy.comparisonHeaders.grovix[lang]}
                        </dt>
                        <dd className="mt-1 font-medium text-[#11151E] dark:text-white">
                          {row.grovix[lang]}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>

              {/* Desktop structured comparison table */}
              <div className="hidden overflow-hidden rounded-xl border border-neutral-200 bg-white md:block dark:border-white/10 dark:bg-[#131822]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50 dark:border-white/10 dark:bg-white/[0.03]">
                      <th className="px-6 py-4 font-semibold text-neutral-900 dark:text-white">
                        {UI_COPY.philosophy.comparisonHeaders.criterion[lang]}
                      </th>
                      <th className="px-6 py-4 font-semibold text-neutral-600 dark:text-neutral-400">
                        {UI_COPY.philosophy.comparisonHeaders.inHouse[lang]}
                      </th>
                      <th className="px-6 py-4 font-bold text-[#059669] dark:text-[#10B981]">
                        {UI_COPY.philosophy.comparisonHeaders.grovix[lang]}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200/80 dark:divide-white/10">
                    {COMPARISON_ROWS.map((row, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 font-semibold text-[#11151E] dark:text-white">
                          {row.criterion[lang]}
                        </td>
                        <td className="px-6 py-4 text-neutral-600 dark:text-neutral-400">
                          {row.inHouse[lang]}
                        </td>
                        <td className="px-6 py-4 font-medium text-neutral-900 dark:text-neutral-100">
                          {row.grovix[lang]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div role="tabpanel" className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SECTOR_MATRIX.map((item, idx) => (
                <article
                  key={item.id}
                  className={`rounded-xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-[#131822] ${
                    idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <h4 className="text-lg font-bold text-[#11151E] dark:text-white">
                    {item.sector[lang]}
                  </h4>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                        {UI_COPY.philosophy.sectorLabels.challenge[lang]}
                      </dt>
                      <dd className="mt-0.5 text-neutral-700 dark:text-neutral-300">
                        {item.challenge[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#9A7210] dark:text-[#D4AF37]">
                        {UI_COPY.philosophy.sectorLabels.system[lang]}
                      </dt>
                      <dd className="mt-0.5 text-neutral-800 dark:text-neutral-200">
                        {item.grovixSystem[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                        {UI_COPY.philosophy.sectorLabels.outcome[lang]}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#11151E] dark:text-white">
                        {item.targetOutcome[lang]}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
