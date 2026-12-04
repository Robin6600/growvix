export type Language = 'bn' | 'en';
export type Theme = 'dark' | 'light';

export interface BilingualText {
  bn: string;
  en: string;
}

export type PackageCategory = 'temporary' | 'monthly';

export interface PackageItem {
  id: string;
  category: PackageCategory;
  name: BilingualText;
  subtitle: BilingualText;
  price: number;
  billingCycle: BilingualText;
  durationOrCadence: BilingualText;
  strategyIncluded: BilingualText;
  deliverables: {
    bn: string[];
    en: string[];
  };
  idealFor: BilingualText;
  featured?: boolean;
  featuredLabel?: BilingualText;
}

export type ExtraPricingModel = 'range' | 'per_unit' | 'custom';

export interface ExtraService {
  id: string;
  name: BilingualText;
  rateLabel: BilingualText;
  description: BilingualText;
  pricingModel: ExtraPricingModel;
  minPrice: number;
  maxPrice: number;
  unitPrice?: number;
  unitLabel?: BilingualText;
  defaultQuantity?: number;
}

export type WorkCategory = 'all' | 'corporate' | 'healthcare_edu' | 'showroom_lifestyle';

export interface WorkItem {
  id: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  sector: BilingualText;
  outcome: BilingualText;
  summary: BilingualText;
  format: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export interface ClientItem {
  id: string;
  name: string;
  sector: BilingualText;
}

export interface ComparisonRow {
  criterion: BilingualText;
  inHouse: BilingualText;
  grovix: BilingualText;
}

export interface SectorMatrixItem {
  id: string;
  sector: BilingualText;
  challenge: BilingualText;
  grovixSystem: BilingualText;
  targetOutcome: BilingualText;
}

export interface EstimatorSelection {
  basePackageId: string | null;
  selectedExtraIds: string[];
  extraReelsQty: number;
  extraGraphicsQty: number;
}

export interface EstimatorLineItem {
  id: string;
  label: string;
  priceDisplay: string;
  min: number;
  max: number;
  isCustom?: boolean;
}

export interface EstimateSummary {
  basePackage: PackageItem | null;
  items: EstimatorLineItem[];
  minTotal: number;
  maxTotal: number;
  hasCustomQuoteItem: boolean;
  isEmpty: boolean;
}

export interface InquiryFormData {
  businessName: string;
  sector: string;
  packageChoice: string;
  message: string;
}

export interface InquiryFormErrors {
  businessName?: string;
  sector?: string;
  message?: string;
}
