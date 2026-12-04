import { DIRECT_WHATSAPP_BASE } from '../data/config';
import { EXTRA_SERVICES, PACKAGES } from '../data/content';
import type {
  EstimateSummary,
  EstimatorLineItem,
  EstimatorSelection,
  InquiryFormData,
  InquiryFormErrors,
  Language,
  PackageItem,
} from '../types/agency';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(input: string): string {
  return input.replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

/**
 * Formats integer amounts using South Asian / Bangladeshi comma grouping
 * (e.g., 100000 -> "1,00,000" or "১,০০,০০০", 200000 -> "2,00,000" or "২,০০,০০০").
 */
export function formatIndianNumber(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  const raw = String(rounded);
  if (raw.length <= 3) return raw;
  const lastThree = raw.slice(-3);
  const rest = raw.slice(0, -3);
  const groupedRest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${groupedRest},${lastThree}`;
}

export function formatBDT(amount: number, lang: Language): string {
  const formatted = formatIndianNumber(amount);
  if (lang === 'bn') {
    return `${toBengaliDigits(formatted)} টাকা`;
  }
  return `${formatted} BDT`;
}

export function formatBDTRange(min: number, max: number, lang: Language): string {
  if (min === max) {
    return formatBDT(min, lang);
  }
  const minFormatted = formatIndianNumber(min);
  const maxFormatted = formatIndianNumber(max);
  if (lang === 'bn') {
    return `${toBengaliDigits(minFormatted)} – ${toBengaliDigits(maxFormatted)} টাকা`;
  }
  return `${minFormatted} – ${maxFormatted} BDT`;
}

export function calculateEstimate(
  selection: EstimatorSelection,
  lang: Language,
  packages: PackageItem[] = PACKAGES
): EstimateSummary {
  const basePackage = selection.basePackageId
    ? packages.find((pkg) => pkg.id === selection.basePackageId) ?? null
    : null;

  const items: EstimatorLineItem[] = [];
  let minTotal = 0;
  let maxTotal = 0;
  let hasCustomQuoteItem = false;

  if (basePackage) {
    minTotal += basePackage.price;
    maxTotal += basePackage.price;
    items.push({
      id: basePackage.id,
      label: basePackage.name[lang],
      priceDisplay: `${formatBDT(basePackage.price, lang)} ${basePackage.billingCycle[lang]}`,
      min: basePackage.price,
      max: basePackage.price,
    });
  }

  for (const extraId of selection.selectedExtraIds) {
    const service = EXTRA_SERVICES.find((item) => item.id === extraId);
    if (!service) continue;

    if (service.pricingModel === 'custom') {
      hasCustomQuoteItem = true;
      items.push({
        id: service.id,
        label: service.name[lang],
        priceDisplay: service.rateLabel[lang],
        min: 0,
        max: 0,
        isCustom: true,
      });
    } else if (service.pricingModel === 'per_unit' && service.unitPrice) {
      const qty =
        service.id === 'extra-reels'
          ? Math.max(1, selection.extraReelsQty)
          : service.id === 'extra-graphics'
            ? Math.max(1, selection.extraGraphicsQty)
            : 1;
      const subtotal = service.unitPrice * qty;
      minTotal += subtotal;
      maxTotal += subtotal;
      const qtyLabel = lang === 'bn' ? toBengaliDigits(String(qty)) : String(qty);
      const unitName = service.unitLabel ? service.unitLabel[lang] : '';
      items.push({
        id: service.id,
        label: `${service.name[lang]} (${qtyLabel} ${unitName})`,
        priceDisplay: formatBDT(subtotal, lang),
        min: subtotal,
        max: subtotal,
      });
    } else {
      minTotal += service.minPrice;
      maxTotal += service.maxPrice;
      items.push({
        id: service.id,
        label: service.name[lang],
        priceDisplay: formatBDTRange(service.minPrice, service.maxPrice, lang),
        min: service.minPrice,
        max: service.maxPrice,
      });
    }
  }

  return {
    basePackage,
    items,
    minTotal,
    maxTotal,
    hasCustomQuoteItem,
    isEmpty: items.length === 0,
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `${DIRECT_WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export function buildPackageWhatsAppUrl(pkg: PackageItem, lang: Language): string {
  const priceText = `${formatBDT(pkg.price, lang)} (${pkg.billingCycle[lang]})`;
  const message =
    lang === 'bn'
      ? `আসসালামু আলাইকুম GROVIX টিম, আমি আপনাদের "${pkg.name.bn}" (${priceText}) প্যাকেজটি বুক করতে / বিস্তারিত জানতে আগ্রহী। অনুগ্রহ করে যোগাযোগ করুন।`
      : `Hello GROVIX Team, I would like to book / discuss the "${pkg.name.en}" package (${priceText}). Please share the next steps.`;
  return buildWhatsAppUrl(message);
}

export function buildEstimatorWhatsAppUrl(summary: EstimateSummary, lang: Language): string {
  if (summary.isEmpty) {
    const fallback =
      lang === 'bn'
        ? 'আসসালামু আলাইকুম GROVIX টিম, আমি আমাদের ব্যবসার জন্য একটি কাস্টম ভিডিও প্রোডাকশন ও গ্রোথ কোটেশন জানতে চাই।'
        : 'Hello GROVIX Team, I would like to request a custom video production & business growth quotation.';
    return buildWhatsAppUrl(fallback);
  }

  const lines = summary.items.map((item) => `• ${item.label}: ${item.priceDisplay}`);
  const totalStr =
    summary.minTotal > 0 || summary.maxTotal > 0
      ? formatBDTRange(summary.minTotal, summary.maxTotal, lang)
      : lang === 'bn'
        ? 'আলোচনা সাপেক্ষে'
        : 'Custom Quote';

  const customSuffix = summary.hasCustomQuoteItem
    ? lang === 'bn'
      ? ' (+ মেটা অ্যাড ম্যানেজমেন্ট ও অ্যাড স্পেন্ড)'
      : ' (+ Meta Ad Management & Ad Spend)'
    : '';

  const message =
    lang === 'bn'
      ? `আসসালামু আলাইকুম GROVIX টিম,\nআমি আপনাদের ওয়েবসাইটের এস্টিমেটর থেকে নিচের কাস্টম কোটেশনটি তৈরি করেছি:\n\n${lines.join('\n')}\n\nআনুমানিক মোট বাজেট: ${totalStr}${customSuffix}\n\nঅনুগ্রহ করে বিস্তারিত আলোচনা ও শিডিউলের জন্য যোগাযোগ করুন।`
      : `Hello GROVIX Team,\nI configured the following custom quotation on your website:\n\n${lines.join('\n')}\n\nEstimated Total: ${totalStr}${customSuffix}\n\nPlease reach out to finalize the scope and schedule.`;

  return buildWhatsAppUrl(message);
}

export function buildInquiryWhatsAppUrl(data: InquiryFormData, lang: Language): string {
  const pkgLabel =
    data.packageChoice ||
    (lang === 'bn' ? 'কনসাল্টেশনের মাধ্যমে নির্বাচন করব' : 'Need Consultation to Choose');

  const message =
    lang === 'bn'
      ? `আসসালামু আলাইকুম GROVIX টিম,\nনতুন বিজনেস গ্রোথ ইনকোয়ারি:\n\n• প্রতিষ্ঠানের নাম: ${data.businessName.trim()}\n• ব্যবসার খাত: ${data.sector}\n• আগ্রহী প্যাকেজ/ডিমান্ড: ${pkgLabel}\n• বিস্তারিত বার্তা: ${data.message.trim()}`
      : `Hello GROVIX Team,\nNew Business Growth Inquiry:\n\n• Business / Institution: ${data.businessName.trim()}\n• Industry Sector: ${data.sector}\n• Preferred Package / Demand: ${pkgLabel}\n• Project Brief: ${data.message.trim()}`;

  return buildWhatsAppUrl(message);
}

export function validateInquiryForm(
  data: InquiryFormData,
  lang: Language
): InquiryFormErrors {
  const errors: InquiryFormErrors = {};

  if (!data.businessName.trim() || data.businessName.trim().length < 2) {
    errors.businessName =
      lang === 'bn'
        ? 'অনুগ্রহ করে আপনার প্রতিষ্ঠান বা ব্যবসার নাম লিখুন।'
        : 'Please enter your business or institution name.';
  }

  if (!data.sector.trim()) {
    errors.sector =
      lang === 'bn'
        ? 'অনুগ্রহ করে আপনার ব্যবসার খাত নির্বাচন করুন।'
        : 'Please select your industry sector.';
  }

  if (!data.message.trim() || data.message.trim().length < 8) {
    errors.message =
      lang === 'bn'
        ? 'অনুগ্রহ করে আপনার প্রয়োজন সম্পর্কে অন্তত কয়েকটি শব্দ লিখুন।'
        : 'Please write a brief note (at least 8 characters) about your requirements.';
  }

  return errors;
}
