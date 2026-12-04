import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone, PhoneCall } from 'lucide-react';
import {
  DIRECT_TEL_LINK,
  DIRECT_WHATSAPP_BASE,
  DISPLAY_PHONE,
  FACEBOOK_PAGE_URL,
  INTL_PHONE,
} from '../data/config';
import { PACKAGES, UI_COPY } from '../data/content';
import type { InquiryFormData, InquiryFormErrors, Language } from '../types/agency';
import { buildInquiryWhatsAppUrl, buildWhatsAppUrl, validateInquiryForm } from '../utils/pricing';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    businessName: '',
    sector: '',
    packageChoice: '',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const directMessageHref = buildWhatsAppUrl(
    lang === 'bn'
      ? 'আসসালামু আলাইকুম GROVIX টিম, আমি আমাদের প্রতিষ্ঠানের ভিডিও প্রোডাকশন ও বিজনেস গ্রোথ নিয়ে সরাসরি কথা বলতে চাই।'
      : 'Hello GROVIX Team, I would like to speak directly about video production and business growth for our brand.'
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(formData, lang);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedWhatsAppUrl(null);
      return;
    }

    setErrors({});
    const url = buildInquiryWhatsAppUrl(formData, lang);
    setPreparedWhatsAppUrl(url);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#9A7210] dark:text-[#D4AF37]">
            {UI_COPY.contact.kicker[lang]}
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-tight text-[#11151E] dark:text-[#F4F6FA]">
            {UI_COPY.contact.title[lang]}
          </h2>
          <p className="mt-4 text-base text-neutral-700 dark:text-neutral-300">
            {UI_COPY.contact.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct WhatsApp Call & Message Hub + Facebook Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#131822]">
              <p className="text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                {UI_COPY.contact.callCardTitle[lang]}
              </p>
              <p className="mt-2 font-en tabular-nums text-3xl font-extrabold tracking-tight text-[#11151E] dark:text-white">
                {DISPLAY_PHONE}
              </p>
              <p className="mt-0.5 font-en tabular-nums text-sm text-neutral-600 dark:text-neutral-400">
                {INTL_PHONE}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={DIRECT_WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
                >
                  <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.contact.whatsappCallBtn[lang]}</span>
                </a>

                <a
                  href={directMessageHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-[#F8F7F4] px-5 py-3 text-sm font-semibold text-[#11151E] transition-colors duration-150 hover:border-[#D4AF37] dark:border-white/15 dark:bg-[#0B0E14] dark:text-white dark:hover:border-[#D4AF37]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.contact.whatsappChatBtn[lang]}</span>
                </a>

                <a
                  href={DIRECT_TEL_LINK}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-transparent px-5 py-3 text-sm font-semibold text-neutral-800 transition-colors duration-150 hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:text-neutral-200 dark:hover:border-[#10B981] dark:hover:text-[#10B981]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.contact.directPhoneBtn[lang]}</span>
                </a>
              </div>

              <p className="mt-4 text-xs text-neutral-600 dark:text-neutral-400">
                {UI_COPY.contact.callHelperNote[lang]}
              </p>

              <div className="mt-6 flex items-start gap-3 border-t border-neutral-200/80 pt-5 dark:border-white/10">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7210] dark:text-[#D4AF37]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                    {UI_COPY.contact.locationLabel[lang]}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#11151E] dark:text-white">
                    {UI_COPY.contact.locationValue[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Facebook Page Card */}
            <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-[#131822]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1877F2]/12 text-[#1877F2]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#11151E] dark:text-white">
                    {UI_COPY.contact.facebookTitle[lang]}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    GROVIX Creative Growth Agency
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300">
                {UI_COPY.contact.facebookDesc[lang]}
              </p>
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 px-4 py-2.5 text-xs font-semibold text-[#11151E] transition-colors hover:border-[#1877F2] hover:text-[#1877F2] dark:border-white/15 dark:text-white dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                <span>{UI_COPY.hero.facebookCta[lang]}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#131822]">
              <h3 className="text-xl font-bold text-[#11151E] dark:text-white">
                {UI_COPY.contact.formTitle[lang]}
              </h3>

              {preparedWhatsAppUrl ? (
                <div
                  data-testid="inquiry-confirmation"
                  className="mt-6 rounded-xl border border-[#059669]/40 bg-[#F8F7F4] p-6 dark:border-[#10B981]/40 dark:bg-[#0B0E14]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#059669] dark:text-[#10B981]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-[#11151E] dark:text-white">
                        {UI_COPY.contact.confirmedTitle[lang]}
                      </h4>
                      <p className="mt-1.5 text-sm text-neutral-700 dark:text-neutral-300">
                        {UI_COPY.contact.confirmedText[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-lg border border-neutral-200 bg-white p-4 text-xs text-neutral-700 dark:border-white/10 dark:bg-[#131822] dark:text-neutral-300">
                    <p className="font-semibold text-[#11151E] dark:text-white">
                      {formData.businessName} · {formData.sector}
                    </p>
                    {formData.packageChoice && (
                      <p className="mt-1 text-[#9A7210] dark:text-[#D4AF37]">
                        {formData.packageChoice}
                      </p>
                    )}
                    <p className="mt-1.5">{formData.message}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{UI_COPY.contact.openWhatsappNow[lang]}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPreparedWhatsAppUrl(null)}
                      className="cursor-pointer whitespace-nowrap rounded-lg border border-neutral-300 px-4 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:border-[#D4AF37] dark:border-white/15 dark:text-neutral-200"
                    >
                      {UI_COPY.contact.editInquiry[lang]}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="inquiry-business-name"
                      className="block text-sm font-semibold text-[#11151E] dark:text-white"
                    >
                      {UI_COPY.contact.fields.businessName[lang]}
                    </label>
                    <input
                      id="inquiry-business-name"
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, businessName: e.target.value }));
                        if (errors.businessName) {
                          setErrors((prev) => ({ ...prev, businessName: undefined }));
                        }
                      }}
                      placeholder={UI_COPY.contact.fields.businessPlaceholder[lang]}
                      aria-invalid={Boolean(errors.businessName)}
                      className="mt-2 min-h-[48px] w-full rounded-lg border border-neutral-300 bg-[#F8F7F4] px-4 py-3 text-base text-[#11151E] placeholder:text-neutral-500 focus:border-[#D4AF37] focus:outline-none sm:min-h-[44px] sm:text-sm dark:border-white/15 dark:bg-[#0B0E14] dark:text-white dark:placeholder:text-neutral-500"
                    />
                    {errors.businessName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-sector"
                        className="block text-sm font-semibold text-[#11151E] dark:text-white"
                      >
                        {UI_COPY.contact.fields.sector[lang]}
                      </label>
                      <select
                        id="inquiry-sector"
                        value={formData.sector}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, sector: e.target.value }));
                          if (errors.sector) {
                            setErrors((prev) => ({ ...prev, sector: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.sector)}
                        className="mt-2 min-h-[48px] w-full rounded-lg border border-neutral-300 bg-[#F8F7F4] px-4 py-3 text-base text-[#11151E] focus:border-[#D4AF37] focus:outline-none sm:min-h-[44px] sm:text-sm dark:border-white/15 dark:bg-[#0B0E14] dark:text-white"
                      >
                        <option value="">{UI_COPY.contact.fields.sectorPlaceholder[lang]}</option>
                        {UI_COPY.contact.sectors.map((sec) => (
                          <option key={sec.value} value={sec[lang]}>
                            {sec[lang]}
                          </option>
                        ))}
                      </select>
                      {errors.sector && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.sector}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-package"
                        className="block text-sm font-semibold text-[#11151E] dark:text-white"
                      >
                        {UI_COPY.contact.fields.packageChoice[lang]}
                      </label>
                      <select
                        id="inquiry-package"
                        value={formData.packageChoice}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, packageChoice: e.target.value }))
                        }
                        className="mt-2 min-h-[48px] w-full rounded-lg border border-neutral-300 bg-[#F8F7F4] px-4 py-3 text-base text-[#11151E] focus:border-[#D4AF37] focus:outline-none sm:min-h-[44px] sm:text-sm dark:border-white/15 dark:bg-[#0B0E14] dark:text-white"
                      >
                        <option value="">
                          {lang === 'bn'
                            ? 'কনসাল্টেশনের মাধ্যমে নির্বাচন করব'
                            : 'Need Consultation to Choose'}
                        </option>
                        {PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.name[lang]}>
                            {pkg.name[lang]}
                          </option>
                        ))}
                        <option value={lang === 'bn' ? 'কাস্টম / এক্সট্রা ডিমান্ড' : 'Custom / Extra Demand'}>
                          {lang === 'bn' ? 'কাস্টম / এক্সট্রা ডিমান্ড (ড্রোন, ডকুমেন্টারি)' : 'Custom / Extra Demand (Drone, Documentary)'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-semibold text-[#11151E] dark:text-white"
                    >
                      {UI_COPY.contact.fields.message[lang]}
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder={UI_COPY.contact.fields.messagePlaceholder[lang]}
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 w-full rounded-lg border border-neutral-300 bg-[#F8F7F4] px-4 py-3 text-base text-[#11151E] placeholder:text-neutral-500 focus:border-[#D4AF37] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#0B0E14] dark:text-white dark:placeholder:text-neutral-500"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] sm:w-auto dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.contact.submitBtn[lang]}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
