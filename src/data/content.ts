import { AGENCY_IMAGES } from './config';
import type {
  ClientItem,
  ComparisonRow,
  ExtraService,
  PackageItem,
  SectorMatrixItem,
  WorkCategory,
  WorkItem,
} from '../types/agency';

export const PACKAGES: PackageItem[] = [
  // CATEGORY A: Short-Term & Temporary Packages (1 to 3 Days)
  {
    id: 'temp-1-day',
    category: 'temporary',
    name: {
      bn: '১-দিনের এক্সপ্রেস শুট ও প্রোমো প্যাক',
      en: '1-Day Express Shoot & Promo Pack',
    },
    subtitle: {
      bn: 'এককালীন ক্যাম্পেইন ও তাৎক্ষণিক ভিজিবিলিটি',
      en: 'One-Time Campaign & Rapid Market Visibility',
    },
    price: 12000,
    billingCycle: {
      bn: 'এককালীন (One-Time)',
      en: 'One-Time Investment',
    },
    durationOrCadence: {
      bn: '১ পূর্ণ প্রোডাকশন দিন (পাবনায় সর্বোচ্চ ৬ ঘণ্টা অন-সাইট)',
      en: '1 Full Production Day (Up to 6 hours on-site in Pabna)',
    },
    strategyIncluded: {
      bn: 'বিজনেস থিঙ্কিং অন্তর্ভুক্ত: ক্রেতা আকর্ষণের বিজনেস অ্যাঙ্গেল, হুক প্ল্যানিং ও অফার প্রেজেন্টেশন স্ট্র্যাটেজি।',
      en: 'Business Thinking Included: Buyer-angle positioning, attention hook planning & offer presentation strategy.',
    },
    deliverables: {
      bn: [
        '৩টি হাই-ইমপ্যাক্ট ভার্টিকাল রিলস / শর্টস ভিডিও',
        '২টি প্রমোশনাল গ্রাফিক পোস্টার ডিজাইন',
        'বিজনেস অ্যাঙ্গেল ও শট-লিস্ট স্ক্রিপ্ট প্ল্যানিং',
        'প্রফেশনাল লাইটিং, সিনেমা কালার গ্রেডিং ও সাউন্ড ডিজাইন',
      ],
      en: [
        '3 high-impact vertical Reels / Shorts videos',
        '2 promotional campaign graphic posters',
        'Business angle & hook-first shot planning',
        'Professional lighting, cinema color grading & sound design',
      ],
    },
    idealFor: {
      bn: 'ফ্ল্যাশ অফার, নতুন প্রোডাক্ট অ্যারাইভাল, ডক্টর/চেম্বার পরিচিতি বা জরুরি সোশ্যাল ভিজিবিলিটির জন্য আদর্শ।',
      en: 'Ideal for flash offers, new stock arrivals, doctor/chamber introductions, or urgent social visibility.',
    },
  },
  {
    id: 'temp-2-day',
    category: 'temporary',
    name: {
      bn: '২-দিনের ব্র্যান্ড স্টোরি ও ক্যাম্পেইন প্যাক',
      en: '2-Day Brand Story & Campaign Pack',
    },
    subtitle: {
      bn: 'ব্র্যান্ডের বিশ্বাসযোগ্যতা ও সিজনাল ক্যাম্পেইন',
      en: 'Brand Authority Story & Seasonal Campaign',
    },
    price: 22000,
    billingCycle: {
      bn: 'এককালীন (One-Time)',
      en: 'One-Time Investment',
    },
    durationOrCadence: {
      bn: '২ প্রোডাকশন দিন (পাবনা সদর ও আশেপাশে)',
      en: '2 Production Days (On-site in Pabna & surrounding)',
    },
    strategyIncluded: {
      bn: 'বিজনেস থিঙ্কিং অন্তর্ভুক্ত: স্ট্র্যাটেজিক ব্র্যান্ড পজিশনিং সেশন, স্টোরিটেলিং স্ক্রিপ্ট ও ট্রাস্ট-বিল্ডিং ফ্রেমওয়ার্ক।',
      en: 'Business Thinking Included: Strategic brand positioning session, storytelling script & trust-building framework.',
    },
    deliverables: {
      bn: [
        '১টি মেইন ব্র্যান্ড / শোরুম স্টোরি ভিডিও (১.৫–২ মিনিট)',
        '৫টি হাই-কনভার্টিং প্রমোশনাল রিলস',
        '৪টি ক্যাম্পেইন গ্রাফিক ডিজাইন',
        'সম্পূর্ণ স্ক্রিপ্টরাইটিং ও স্টুডিও ভয়েসওভার',
      ],
      en: [
        '1 flagship brand or showroom story film (1.5–2 mins)',
        '5 high-converting promotional Reels',
        '4 tailored campaign graphic designs',
        'Full scriptwriting & professional voiceover',
      ],
    },
    idealFor: {
      bn: 'শোরুম রিনোভেশন/মেকওভার, ঈদ বা উৎসবের মিনি-ক্যাম্পেইন এবং ক্লিনিক বা শিক্ষা প্রতিষ্ঠানের হাইলাইটের জন্য।',
      en: 'Ideal for showroom makeovers, festive/Eid mini-campaigns, and clinic or school highlights.',
    },
  },
  {
    id: 'temp-3-day',
    category: 'temporary',
    name: {
      bn: '৩-দিনের গ্র্যান্ড লঞ্চ / ইভেন্ট কভারেজ প্যাক',
      en: '3-Day Grand Launch / Mega Event Pack',
    },
    subtitle: {
      bn: 'মেগা উদ্বোধন, এক্সপো ও মাল্টি-অ্যাঙ্গেল কভারেজ',
      en: 'Grand Openings, Expos & Multi-Angle Coverage',
    },
    price: 35000,
    billingCycle: {
      bn: 'এককালীন (One-Time)',
      en: 'One-Time Investment',
    },
    durationOrCadence: {
      bn: '৩ প্রোডাকশন দিন + ৪৮ ঘণ্টায় প্রায়োরিটি ডেলিভারি',
      en: '3 Production Days + Priority 48-Hour Delivery',
    },
    strategyIncluded: {
      bn: 'বিজনেস থিঙ্কিং অন্তর্ভুক্ত: কমপ্লিট লঞ্চ ও ইভেন্ট স্টোরিটেলিং রোডম্যাপ, গেস্ট ইন্টারভিউ অ্যাঙ্গেল ও পোস্ট-ইভেন্ট ব্র্যান্ডিং প্ল্যান।',
      en: 'Business Thinking Included: Complete launch & event storytelling plan, interview angles & post-event authority roadmap.',
    },
    deliverables: {
      bn: [
        '১টি সিনেম্যাটিক আফটারমুভি / ডকুমেন্টারি হাইলাইট (৩–৪ মিনিট)',
        '৮টি টিজার ও হাইলাইট রিলস',
        '৬টি লঞ্চ ও ইভেন্ট গ্রাফিক ক্রিয়েটিভ',
        'মাল্টি-অ্যাঙ্গেল ক্যামেরা কভারেজ ও ৪৮ ঘণ্টায় প্রায়োরিটি ডেলিভারি',
      ],
      en: [
        '1 cinematic aftermovie / documentary highlight (3–4 mins)',
        '8 launch teaser & highlight Reels',
        '6 launch & event graphic creatives',
        'Multi-angle camera coverage & priority 48-hour delivery',
      ],
    },
    idealFor: {
      bn: 'গ্র্যান্ড ওপেনিং, মেগা রিয়েল এস্টেট এক্সপো, বার্ষিক স্কুল/কর্পোরেট ইভেন্ট বা ৩-দিনের সিজনাল ফেস্টিভ্যালের জন্য।',
      en: 'Ideal for grand openings, mega real-estate expos, annual school/corporate events, or 3-day festivals.',
    },
  },

  // CATEGORY B: Monthly Business Growth Retainer Packages (30,000 BDT to 2,00,000 BDT)
  {
    id: 'monthly-starter',
    category: 'monthly',
    name: {
      bn: 'স্টার্টার বিজনেস গ্রোথ',
      en: 'Starter Business Growth',
    },
    subtitle: {
      bn: 'এন্ট্রি মান্থলি গ্রোথ সিস্টেম',
      en: 'Entry Monthly Growth Retainer',
    },
    price: 30000,
    billingCycle: {
      bn: '/ মাস',
      en: '/ Month',
    },
    durationOrCadence: {
      bn: 'নিয়মিত মাসিক প্রোডাকশন ও পেজ গ্রোথ পার্টনারশিপ',
      en: 'Ongoing Monthly Production & Brand Growth Retainer',
    },
    strategyIncluded: {
      bn: 'বিজনেস থিঙ্কিং অন্তর্ভুক্ত: মাসিক বিজনেস অডিট, কম্পিটিটর পজিশনিং এবং কাস্টমার ট্রাস্ট রোডম্যাপ।',
      en: 'Business Thinking Included: Monthly business audit, competitor positioning & customer trust roadmap.',
    },
    deliverables: {
      bn: [
        'মাসে ১০টি সিনেম্যাটিক রিলস / শর্টস ভিডিও',
        '১টি ব্র্যান্ড / কাস্টমার ট্রাস্ট ভিডিও (২ মিনিট)',
        '৮টি প্রমোশনাল গ্রাফিক ও অফার ডিজাইন',
        'সম্পূর্ণ স্ক্রিপ্টিং, সিনেমা-গ্রেড শুট, কালার গ্রেডিং ও বেসিক সোশ্যাল পেজ অপটিমাইজেশন',
      ],
      en: [
        '10 cinematic Reels / Shorts per month',
        '1 brand or customer trust video (2 mins)',
        '8 promotional graphic & offer designs',
        'Full scripting, cinema-grade shoot, color grading & social page optimization',
      ],
    },
    idealFor: {
      bn: 'পাবনার ক্রমবর্ধমান শোরুম, চেম্বার, রেস্টুরেন্ট ও স্থানীয় ব্র্যান্ডের ধারাবাহিক ডিজিটাল উপস্থিতির জন্য।',
      en: 'Built for growing local showrooms, clinics, restaurants & service brands establishing consistent trust.',
    },
  },
  {
    id: 'monthly-growth',
    category: 'monthly',
    name: {
      bn: 'গ্রোথ অ্যাক্সিলারেটর',
      en: 'Growth Accelerator',
    },
    subtitle: {
      bn: 'সবচেয়ে জনপ্রিয় বিজনেস গ্রোথ প্যাকেজ',
      en: 'Most Popular Monthly Growth System',
    },
    price: 55000,
    billingCycle: {
      bn: '/ মাস',
      en: '/ Month',
    },
    durationOrCadence: {
      bn: 'ডেডিকেটেড শুট ডে + মাসিক পারফরম্যান্স রিভিউ',
      en: 'Dedicated Shoot Days + Monthly Performance Review',
    },
    strategyIncluded: {
      bn: 'বিজনেস থিঙ্কিং অন্তর্ভুক্ত: ডিপ বায়ার-সাইকোলজি ফানেল (TOFU-MOFU-BOFU), মাসিক কনটেন্ট ক্যালেন্ডার ও কনভার্শন হুক।',
      en: 'Business Thinking Included: Deep buyer-psychology funnel (TOFU-MOFU-BOFU), monthly content calendar & conversion hooks.',
    },
    deliverables: {
      bn: [
        'মাসে ১৮টি হাই-কনভার্টিং রিলস / শর্টস ভিডিও',
        '২টি ব্র্যান্ড / সাকসেস স্টোরি ফিল্ম (২–৩ মিনিট)',
        '১৫টি ক্যাম্পেইন ও প্রোডাক্ট গ্রাফিক ডিজাইন',
        'ডেডিকেটেড শুট ডে, অ্যাড-রেডি ক্রিয়েটিভস ও মাসিক গ্রোথ পারফরম্যান্স রিভিউ',
      ],
      en: [
        '18 high-converting Reels / Shorts per month',
        '2 brand or customer success story films (2–3 mins)',
        '15 campaign & product graphic designs',
        'Dedicated shoot days, ad-ready creatives & monthly performance review',
      ],
    },
    idealFor: {
      bn: 'প্রতিষ্ঠিত ফার্নিচার/রিটেইল শোরুম, ডায়াগনস্টিক সেন্টার, স্কুল-কলেজ ও দ্রুত সেলস বাড়াতে চাওয়া ব্যবসার জন্য।',
      en: 'Ideal for established showrooms, diagnostic centers, academies & businesses scaling qualified leads.',
    },
    featured: true,
    featuredLabel: {
      bn: 'সবচেয়ে জনপ্রিয়',
      en: 'Most Popular',
    },
  },
  {
    id: 'monthly-leader',
    category: 'monthly',
    name: {
      bn: 'মার্কেট লিডার প্রো',
      en: 'Market Leader Pro',
    },
    subtitle: {
      bn: 'হাই-স্কেল ব্র্যান্ড অথরিটি ও লিড জেনারেশন',
      en: 'High-Scale Brand Authority & Lead Funnel',
    },
    price: 100000,
    billingCycle: {
      bn: '/ মাস',
      en: '/ Month',
    },
    durationOrCadence: {
      bn: 'পূর্ণাঙ্গ সোশ্যাল ম্যানেজমেন্ট + পাক্ষিক স্ট্র্যাটেজি সেশন',
      en: 'Full Social Channel Management + Bi-Weekly Strategy',
    },
    strategyIncluded: {
      bn: 'বিজনেস থিঙ্কিং অন্তর্ভুক্ত: কমপ্লিট ব্র্যান্ড অথরিটি ইঞ্জিনিয়ারিং, সিজনাল ক্যাম্পেইন আর্কিটেকচার ও লিড-জেনারেশন ফানেল।',
      en: 'Business Thinking Included: Complete brand authority engineering, seasonal campaign architecture & lead-generation funnel.',
    },
    deliverables: {
      bn: [
        'মাসে ২৮টি সিনেম্যাটিক রিলস / শর্টস ভিডিও',
        '৩টি কর্পোরেট / ব্র্যান্ড ডকুমেন্টারি ফিল্ম',
        '২২টি প্রিমিয়াম গ্রাফিক ও ব্যানার ক্রিয়েটিভ',
        'মাসে ১টি ইভেন্ট / পিআর কভারেজ + পূর্ণাঙ্গ সোশ্যাল মিডিয়া ম্যানেজমেন্ট',
        'মেটা অ্যাড ক্যাম্পেইন সেটআপ ও প্রতি ১৫ দিনে স্ট্র্যাটেজি কনসাল্টেশন',
      ],
      en: [
        '28 cinematic Reels / Shorts per month',
        '3 corporate / brand documentary films',
        '22 premium graphics & campaign banners',
        '1 monthly event / PR coverage + full social channel management',
        'Meta ad campaign setup & bi-weekly executive strategy consultation',
      ],
    },
    idealFor: {
      bn: 'মাল্টি-ব্রাঞ্চ রিটেইল, বড় হসপিটাল, হাউজিং প্রজেক্ট এবং জেলা পর্যায়ে একচ্ছত্র ব্র্যান্ড নেতৃত্ব তৈরির জন্য।',
      en: 'Built for multi-branch retail, major hospitals, housing developers & undisputed regional market leaders.',
    },
  },
  {
    id: 'monthly-enterprise',
    category: 'monthly',
    name: {
      bn: 'এন্টারপ্রাইজ ৩৬০° ডমিন্যান্স',
      en: 'Enterprise 360° Dominance',
    },
    subtitle: {
      bn: 'ফ্ল্যাগশিপ কর্পোরেট ও ইন্ডাস্ট্রিয়াল টিয়ার',
      en: 'Flagship Corporate & Industrial Tier',
    },
    price: 200000,
    billingCycle: {
      bn: '/ মাস',
      en: '/ Month',
    },
    durationOrCadence: {
      bn: 'ডেডিকেটেড ক্রিয়েটিভ ডিরেক্টর, মাল্টি-ডে ক্রু ও ROI অডিট',
      en: 'Dedicated Creative Director, Multi-Day Crew & Monthly ROI Audit',
    },
    strategyIncluded: {
      bn: 'বিজনেস থিঙ্কিং অন্তর্ভুক্ত: ডেডিকেটেড ক্রিয়েটিভ ডিরেক্টর ও বিজনেস গ্রোথ স্ট্র্যাটেজিস্ট, পূর্ণাঙ্গ মার্কেট-ডমিনেশন ব্লুপ্রিন্ট ও O2O (Online-to-Offline) সেলস অ্যালাইনমেন্ট।',
      en: 'Business Thinking Included: Dedicated Creative Director & Business Growth Strategist, full market-domination blueprint & O2O sales alignment.',
    },
    deliverables: {
      bn: [
        'মাসে ৪৫+ সিনেম্যাটিক রিলস / শর্টস ভিডিও',
        '৪টি ফ্ল্যাগশিপ ডকুমেন্টারি / ব্র্যান্ড ফিল্ম',
        '৩৫+ বেসপোক গ্রাফিক ক্রিয়েটিভ ও ক্যাম্পেইন অ্যাসেট',
        'প্রায়োরিটি মাল্টি-ডে প্রোডাকশন ক্রু, মাসিক ড্রোন এরিয়াল সেশন ও প্রেজেন্টার/হোস্ট সেশন অন্তর্ভুক্ত',
        'মাল্টি-প্ল্যাটফর্ম গ্রোথ ও অ্যাড ম্যানেজমেন্ট + এক্সিকিউটিভ মাসিক ROI গ্রোথ অডিট রিপোর্ট',
      ],
      en: [
        '45+ cinematic Reels / Shorts per month',
        '4 flagship documentaries / corporate brand films',
        '35+ bespoke graphic creatives & campaign assets',
        'Priority multi-day crew, monthly Drone aerial session & Presenter/Host session included',
        'Full multi-platform growth & ad management + executive monthly ROI audit report',
      ],
    },
    idealFor: {
      bn: 'মাল্টি-কোটি টাকার রিয়েল এস্টেট, ইন্ডাস্ট্রিয়াল গ্রুপ, চেইন হসপিটাল ও কর্পোরেট এন্টারপ্রাইজের পূর্ণাঙ্গ ব্র্যান্ড ডমিন্যান্সের জন্য।',
      en: 'Engineered for multi-crore real estate developments, industrial groups, hospital networks & corporate enterprises.',
    },
  },
];

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: 'extra-drone',
    name: {
      bn: '৪কে ড্রোন / এরিয়াল সিনেমাটোগ্রাফি',
      en: '4K Drone / Aerial Cinematography',
    },
    rateLabel: {
      bn: '৫,০০০ – ১২,০০০ টাকা / সেশন',
      en: '5,000 – 12,000 BDT / Session',
    },
    description: {
      bn: 'ফ্লাইট টাইম, লোকেশন ও এরিয়াল কালার গ্রেডিং অনুযায়ী—হাউজিং প্রজেক্ট, ক্যাম্পাস, রিসোর্ট ও ইভেন্টের জন্য।',
      en: 'Based on flight time, location & aerial color grading — ideal for real estate, campuses, resorts & expos.',
    },
    pricingModel: 'range',
    minPrice: 5000,
    maxPrice: 12000,
  },
  {
    id: 'extra-documentary',
    name: {
      bn: 'কর্পোরেট ডকুমেন্টারি / প্রোফাইল ফিল্ম',
      en: 'Corporate Documentary / Profile Film',
    },
    rateLabel: {
      bn: '১৫,০০০ – ৪০,০০০ টাকা',
      en: '15,000 – 40,000 BDT',
    },
    description: {
      bn: 'স্ক্রিপ্টের গভীরতা, ইন্টারভিউ, শুট ডে এবং রানটাইম অনুযায়ী পূর্ণাঙ্গ প্রাতিষ্ঠানিক ডকুমেন্টারি।',
      en: 'Full institutional profile film priced by script depth, interviews, shoot days & final runtime.',
    },
    pricingModel: 'range',
    minPrice: 15000,
    maxPrice: 40000,
  },
  {
    id: 'extra-presenter',
    name: {
      bn: 'অন-ক্যামেরা প্রেজেন্টার / হোস্ট',
      en: 'On-Camera Presenter / Host',
    },
    rateLabel: {
      bn: '৩,০০০ – ৮,০০০ টাকা / শুট',
      en: '3,000 – 8,000 BDT / Shoot',
    },
    description: {
      bn: 'ট্যালেন্ট প্রোফাইল ও শুটের সময়কাল অনুযায়ী প্রফেশনাল উপস্থাপক / অ্যাঙ্কর যুক্ত করা।',
      en: 'Professional anchor or brand presenter matched to your industry tone and shoot duration.',
    },
    pricingModel: 'range',
    minPrice: 3000,
    maxPrice: 8000,
  },
  {
    id: 'extra-voiceover',
    name: {
      bn: 'স্টুডিও ভয়েসওভার ও প্রফেশনাল স্ক্রিপ্টিং',
      en: 'Studio Voiceover & Professional Scripting',
    },
    rateLabel: {
      bn: '১,৫০০ – ৪,০০০ টাকা / প্রজেক্ট',
      en: '1,500 – 4,000 BDT / Project',
    },
    description: {
      bn: 'বাংলা বা ইংরেজিতে ব্রডকাস্ট-মানের ভয়েসওভার এবং কনভার্শন-কেন্দ্রিক কমার্শিয়াল স্ক্রিপ্ট।',
      en: 'Broadcast-grade Bangla or English studio narration paired with conversion-focused scripting.',
    },
    pricingModel: 'range',
    minPrice: 1500,
    maxPrice: 4000,
  },
  {
    id: 'extra-reels',
    name: {
      bn: 'এক্সট্রা প্রোমো রিলস ভিডিও',
      en: 'Extra Promo Reels Video',
    },
    rateLabel: {
      bn: '১,৫০০ টাকা / রিলস',
      en: '1,500 BDT / Reel',
    },
    description: {
      bn: 'মূল প্যাকেজের বাইরে অতিরিক্ত হাই-ইমপ্যাক্ট রিলস বা শর্টস যুক্ত করুন প্রয়োজন অনুযায়ী।',
      en: 'Add extra cinema-edited vertical Reels or Shorts beyond your core package anytime.',
    },
    pricingModel: 'per_unit',
    minPrice: 1500,
    maxPrice: 1500,
    unitPrice: 1500,
    unitLabel: { bn: 'রিলস', en: 'Reels' },
    defaultQuantity: 2,
  },
  {
    id: 'extra-graphics',
    name: {
      bn: 'এক্সট্রা প্রমোশনাল গ্রাফিক ডিজাইন',
      en: 'Extra Promotional Graphic Design',
    },
    rateLabel: {
      bn: '৫০০ টাকা / গ্রাফিক ডিজাইন',
      en: '500 BDT / Graphic Design',
    },
    description: {
      bn: 'অফার পোস্টার, সোশ্যাল ক্যারোসেল বা ব্র্যান্ড ব্যানার—সঠিক কনসিস্টেন্সি বজায় রেখে ডিজাইন।',
      en: 'Consistent offer posters, carousels, or campaign banners tailored to your brand guidelines.',
    },
    pricingModel: 'per_unit',
    minPrice: 500,
    maxPrice: 500,
    unitPrice: 500,
    unitLabel: { bn: 'গ্রাফিক', en: 'Graphics' },
    defaultQuantity: 4,
  },
  {
    id: 'extra-ads',
    name: {
      bn: 'মেটা / ফেসবুক অ্যাড ক্যাম্পেইন ম্যানেজমেন্ট',
      en: 'Meta / Facebook Ad Campaign Management',
    },
    rateLabel: {
      bn: 'কাস্টম ম্যানেজমেন্ট ফি + অ্যাকচুয়াল অ্যাড স্পেন্ড',
      en: 'Custom Management Fee + Actual Ad Spend',
    },
    description: {
      bn: 'পাবনা-কেন্দ্রিক অডিয়েন্স টার্গেটিং, ইনবক্স/কল লিড অপটিমাইজেশন ও স্বচ্ছ বাজেট রিপোর্টিং।',
      en: 'Hyper-local Pabna audience targeting, call & inbox lead optimization, and transparent spend reporting.',
    },
    pricingModel: 'custom',
    minPrice: 0,
    maxPrice: 0,
  },
];

export const BLUEPRINT_STEPS = [
  {
    number: '01',
    title: {
      bn: 'বায়ার সাইকোলজি ও মার্কেট গ্যাপ অডিট',
      en: 'Buyer Psychology & Market Gap Audit',
    },
    description: {
      bn: 'ক্যামেরা ধরার আগে আমরা বুঝি—আপনার ক্রেতা কেন কিনতে দ্বিধা করে, প্রতিযোগীরা কোথায় দুর্বল, এবং কোন তথ্যটি দেখালে ক্রেতার আস্থা তৈরি হবে।',
      en: 'Before touching a camera, we study why your buyers hesitate, where competitors fall flat, and what proof triggers immediate trust.',
    },
  },
  {
    number: '02',
    title: {
      bn: 'ট্রাস্ট-ফার্স্ট ব্র্যান্ড পজিশনিং ও স্ক্রিপ্ট আর্কিটেকচার',
      en: 'Trust-First Brand Positioning & Script Architecture',
    },
    description: {
      bn: 'প্রতিটি ভিডিওর প্রথম ৩ সেকেন্ডের হুক, বিশ্বাস তৈরির যুক্তি এবং স্পষ্ট কল-টু-অ্যাকশন আমরা ব্যবসায়িক মনস্তত্ত্ব অনুযায়ী স্ক্রিপ্ট করি।',
      en: 'We architect every 3-second hook, authority proof point, and clear call-to-action using structured buyer persuasion.',
    },
  },
  {
    number: '03',
    title: {
      bn: 'সিনেমা-গ্রেড প্রোডাকশন ও ভিজ্যুয়াল অথরিটি',
      en: 'Cinema-Grade Production & Visual Authority',
    },
    description: {
      bn: '১৬+ বছরের সম্মিলিত প্রোডাকশন অভিজ্ঞতায় প্রফেশনাল লাইটিং, ফ্রেমিং, কালার গ্রেডিং ও সাউন্ড ডিজাইন আপনার প্রতিষ্ঠানকে মার্কেটের শীর্ষে উপস্থাপন করে।',
      en: '16+ years of combined filmmaking craft—lighting, framing, color grading, and sound design—positions your brand as the clear authority.',
    },
  },
  {
    number: '04',
    title: {
      bn: 'মাল্টি-চ্যানেল ডিস্ট্রিবিউশন ও ওয়াক-ইন / লিড কনভার্শন',
      en: 'Multi-Channel Distribution & Walk-In / Lead Conversion',
    },
    description: {
      bn: 'শুধু ভিউ নয়—ফেসবুক, রিলস ও লোকাল অ্যাড ফানেলের মাধ্যমে ভিডিওগুলোকে সরাসরি ফোন কল, ইনবক্স ইনকোয়ারি ও শোরুম ভিজিটে রূপান্তর করি।',
      en: 'Beyond vanity views—we align Reels, documentaries, and local ad funnels to drive phone inquiries, showroom walk-ins, and bookings.',
    },
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: { bn: 'মাসিক মোট খরচ', en: 'Total Monthly Cost' },
    inHouse: {
      bn: '৮০,০০০ – ১,৫০,০০০+ টাকা (বেতন + ক্যামেরা + অফিস)',
      en: '80,000 – 1,50,000+ BDT (Salaries + Gear + Overhead)',
    },
    grovix: {
      bn: '৩০,০০০ টাকা থেকে স্কেলেবল (জিরো গিয়ার ইনভেস্টমেন্ট)',
      en: 'Scalable from 30,000 BDT (Zero Gear Investment)',
    },
  },
  {
    criterion: { bn: 'বিজনেস থিঙ্কিং ও স্ট্র্যাটেজি', en: 'Business Thinking & Strategy' },
    inHouse: {
      bn: 'শুধু ক্যামেরাম্যান বা এডিটর—স্ট্র্যাটেজিক গ্রোথ প্ল্যান অনুপস্থিত',
      en: 'Operator-only execution — lacks buyer psychology & funnel',
    },
    grovix: {
      bn: 'মার্কেট অডিট, পজিশনিং ও কনভার্শন স্ক্রিপ্ট প্রতিটি প্যাকেজে',
      en: 'Market audit, brand positioning & conversion scripts included',
    },
  },
  {
    criterion: { bn: 'প্রোডাকশন ইক্যুইপমেন্ট ও কোয়ালিটি', en: 'Production Gear & Cinema Craft' },
    inHouse: {
      bn: 'সীমিত গিয়ার ও সাধারণ লাইটিং—ব্র্যান্ড ইমেজ দুর্বল দেখায়',
      en: 'Entry-level gear & flat lighting that undercuts brand prestige',
    },
    grovix: {
      bn: '১৬+ বছরের অভিজ্ঞতায় সিনেমা ক্যামেরা, লাইটিং ও সাউন্ড স্ট্যান্ডার্ড',
      en: 'Cinema cameras, sculpted lighting & 16+ years production craft',
    },
  },
  {
    criterion: { bn: 'টিম ম্যানেজমেন্ট ও হ্যাসেল', en: 'Management Overhead' },
    inHouse: {
      bn: 'নিয়োগ, ছুটি, ট্রেইনিং ও ডেডলাইন ফলোআপের সার্বক্ষণিক চাপ',
      en: 'Constant hiring, turnover, supervision & missed deadlines',
    },
    grovix: {
      bn: '০% হ্যাসেল — পরিকল্পনা থেকে ডেলিভারি সম্পূর্ণ দায়িত্ব GROVIX-এর',
      en: '0% Hassle — Strategy to final delivery managed end-to-end',
    },
  },
];

export const SECTOR_MATRIX: SectorMatrixItem[] = [
  {
    id: 'sector-realestate',
    sector: { bn: 'রিয়েল এস্টেট ও হাউজিং প্রজেক্ট', en: 'Real Estate & Housing Projects' },
    challenge: {
      bn: 'কোটি টাকার বিনিয়োগে ক্রেতার চরম আস্থাহীনতা ও সাইট ভিজিটের অভাব।',
      en: 'High-ticket buyer hesitation and low qualified site visits.',
    },
    grovixSystem: {
      bn: '৪কে এরিয়াল ড্রোন ট্যুর, প্রজেক্ট প্রগ্রেস ডকুমেন্টারি ও লিগ্যাল-ট্রাস্ট স্টোরিটেলিং।',
      en: '4K aerial drone tours, build-progress documentaries & legal-trust storytelling.',
    },
    targetOutcome: {
      bn: 'মানসম্মত প্রপার্টি ইনকোয়ারি ও সরাসরি সাইট ভিজিট বৃদ্ধি।',
      en: 'Higher-intent buyer calls and scheduled project site visits.',
    },
  },
  {
    id: 'sector-healthcare',
    sector: { bn: 'হসপিটাল, ডায়াগনস্টিক ও চিকিৎসক', en: 'Hospitals, Diagnostics & Doctors' },
    challenge: {
      bn: 'রোগী ও পরিবারের আস্থা অর্জন এবং আধুনিক সেবার স্বচ্ছ উপস্থাপনা।',
      en: 'Earning patient family trust and clearly presenting medical care.',
    },
    grovixSystem: {
      bn: 'সচেতনতামূলক ডাক্তার ইন্টারভিউ, ল্যাব টেকনোলজি শোকেস ও রোগীর প্রশান্তির গল্প।',
      en: 'Authority doctor Q&As, diagnostic facility tours & ethical patient care stories.',
    },
    targetOutcome: {
      bn: 'সিরিয়াল বুকিং বৃদ্ধি ও জেলার সবচেয়ে বিশ্বস্ত স্বাস্থ্যসেবা ইমেজ।',
      en: 'Increased appointment bookings and regional healthcare authority.',
    },
  },
  {
    id: 'sector-education',
    sector: { bn: 'স্কুল, কলেজ ও ক্যাডেট একাডেমি', en: 'Schools, Colleges & Cadet Academies' },
    challenge: {
      bn: 'ভর্তি মৌসুমে অভিভাবকদের আস্থা জয় ও শৃঙ্খলাবদ্ধ ক্যাম্পাস পরিবেশ তুলে ধরা।',
      en: 'Winning parent confidence during peak admission seasons.',
    },
    grovixSystem: {
      bn: 'ক্যাম্পাস লাইফ ডকুমেন্টারি, সাফল্যের গল্প ও ডিসিপ্লিন-কেন্দ্রিক ভর্তি ক্যাম্পেইন।',
      en: 'Campus culture documentaries, student achievement reels & admission funnels.',
    },
    targetOutcome: {
      bn: 'ভর্তি ইনকোয়ারি বৃদ্ধি ও অভিভাবক মহলে দীর্ঘমেয়াদি সুনাম।',
      en: 'Stronger admission inquiries and long-term institutional prestige.',
    },
  },
  {
    id: 'sector-showroom',
    sector: { bn: 'শোরুম, ফার্নিচার ও রিটেইল', en: 'Showrooms, Furniture & Retail' },
    challenge: {
      bn: 'শুধু দাম কমিয়ে প্রতিযোগিতা নয়—পণ্যের মান ও আভিজাত্য ক্রেতাকে বোঝানো।',
      en: 'Standing out on craftsmanship and quality rather than price wars.',
    },
    grovixSystem: {
      bn: 'হাই-এন্ড প্রোডাক্ট ডিটেইল রিলস, শোরুম ওয়াকথ্রু ও ফেস্টিভ অফার ফানেল।',
      en: 'Tactile product detail reels, showroom walkthroughs & festive offer funnels.',
    },
    targetOutcome: {
      bn: 'শোরুম ওয়াক-ইন ফুটফল ও হাই-মার্জিন সেলস বৃদ্ধি।',
      en: 'Consistent showroom walk-ins and stronger average order value.',
    },
  },
  {
    id: 'sector-hospitality',
    sector: { bn: 'রেস্টুরেন্ট, রিসোর্ট ও হসপিটালিটি', en: 'Restaurants, Resorts & Hospitality' },
    challenge: {
      bn: 'উইকএন্ড ছাড়াও সপ্তাহের অন্যান্য দিনে নিয়মিত গেস্ট ও ফ্যামিলি ডাইনিং আকর্ষণ।',
      en: 'Sustaining dining footfall and bookings beyond weekend peaks.',
    },
    grovixSystem: {
      bn: 'অ্যাম্বিয়েন্স-কেন্দ্রিক ফুড সিনেমাটোগ্রাফি, রিভারভিউ ড্রোন শট ও ইভেন্ট প্রমোশন।',
      en: 'Atmospheric food cinematography, dusk ambience reels & event promotions.',
    },
    targetOutcome: {
      bn: 'টেবিল রিজার্ভেশন, ফ্যামিলি ভিজিট ও কর্পোরেট ইভেন্ট বুকিং বৃদ্ধি।',
      en: 'Higher table reservations, family visits & corporate event bookings.',
    },
  },
];

export const WORK_CATEGORIES: { id: WorkCategory; label: { bn: string; en: string } }[] = [
  { id: 'all', label: { bn: 'সব কাজ', en: 'All Work' } },
  { id: 'corporate', label: { bn: 'কর্পোরেট ও প্রজেক্ট', en: 'Corporate & Projects' } },
  { id: 'healthcare_edu', label: { bn: 'হেলথকেয়ার ও শিক্ষা', en: 'Healthcare & Education' } },
  { id: 'showroom_lifestyle', label: { bn: 'শোরুম ও লাইফস্টাইল', en: 'Showroom & Lifestyle' } },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'work-1',
    category: 'corporate',
    categoryLabel: { bn: 'কর্পোরেট ও প্রজেক্ট', en: 'Corporate & Projects' },
    title: {
      bn: 'আবাসিক হাউজিং ও প্রপার্টি ডকুমেন্টারি ক্যাম্পেইন',
      en: 'Residential Housing & Property Documentary Campaign',
    },
    sector: { bn: 'রিয়েল এস্টেট · পাবনা', en: 'Real Estate · Pabna' },
    outcome: {
      bn: 'উচ্চ-আগ্রহী প্রপার্টি কল ও সাইট ভিজিট ফানেল',
      en: 'High-Intent Buyer Calls & Site Visit Funnel',
    },
    summary: {
      bn: 'গোল্ডেন আওয়ার আর্কিটেকচারাল সিনেমাটোগ্রাফি, ড্রোন এস্ট্যাবলিশিং শট ও বিনিয়োগকারীদের বিশ্বাস তৈরির স্ক্রিপ্টে নির্মিত প্রজেক্ট ফিল্ম।',
      en: 'Golden-hour architectural cinematography, aerial establishing frames, and investor-trust scripting for regional housing developments.',
    },
    format: { bn: '৪কে ডকুমেন্টারি + ১২ রিলস', en: '4K Documentary + 12 Reels' },
    image: AGENCY_IMAGES.workRealEstate,
    imageAlt: {
      bn: 'গোল্ডেন আওয়ারে আধুনিক আবাসিক হাউজিং প্রকল্পের আর্কিটেকচারাল দৃশ্য',
      en: 'Architectural exterior view of a modern residential housing complex at golden hour',
    },
  },
  {
    id: 'work-2',
    category: 'healthcare_edu',
    categoryLabel: { bn: 'হেলথকেয়ার ও শিক্ষা', en: 'Healthcare & Education' },
    title: {
      bn: 'হসপিটাল ও ডায়াগনস্টিক ট্রাস্ট-বিল্ডিং ভিডিও সিরিজ',
      en: 'Hospital & Diagnostic Trust-Building Video Series',
    },
    sector: { bn: 'হেলথকেয়ার · পাবনা', en: 'Healthcare · Pabna' },
    outcome: {
      bn: 'স্বচ্ছ চিকিৎসাসেবা ও রোগীদের আস্থা বৃদ্ধি',
      en: 'Elevated Patient Trust & Specialist Visibility',
    },
    summary: {
      bn: 'আধুনিক ল্যাব সুবিধা, বিশেষজ্ঞ চিকিৎসকদের সচেতনতামূলক বার্তা ও পরিচ্ছন্ন পরিবেশের প্রশান্তিময় ভিজ্যুয়াল উপস্থাপনা।',
      en: 'Calm, credible visual storytelling highlighting diagnostic precision, specialist guidance, and modern clinical hygiene.',
    },
    format: { bn: 'হেলথ সিরিজ + ব্র্যান্ড ফিল্ম', en: 'Health Series + Brand Film' },
    image: AGENCY_IMAGES.workHealthcare,
    imageAlt: {
      bn: 'আধুনিক প্রাইভেট হসপিটাল ও ডায়াগনস্টিক সেন্টারের অভ্যন্তরীণ দৃশ্য',
      en: 'Contemporary private hospital and diagnostic center lobby interior',
    },
  },
  {
    id: 'work-3',
    category: 'healthcare_edu',
    categoryLabel: { bn: 'হেলথকেয়ার ও শিক্ষা', en: 'Healthcare & Education' },
    title: {
      bn: 'শিক্ষা প্রতিষ্ঠান ও ক্যাডেট একাডেমি অ্যাডমিশন ফিল্ম',
      en: 'School & Cadet Academy Admission Authority Film',
    },
    sector: { bn: 'শিক্ষা · পাবনা', en: 'Education · Pabna' },
    outcome: {
      bn: 'ভর্তি মৌসুমে অভিভাবকদের সরাসরি ইনকোয়ারি বৃদ্ধি',
      en: 'Peak-Season Parent Inquiries & Institutional Prestige',
    },
    summary: {
      bn: 'ক্যাম্পাসের শৃঙ্খলা, আধুনিক পাঠদান এবং শিক্ষার্থীদের সার্বিক বিকাশকে কেন্দ্র করে অভিভাবক-বান্ধব ভর্তি ক্যাম্পেইন প্রোডাকশন।',
      en: 'Parent-focused admission storytelling showcasing campus discipline, modern instruction, and student growth milestones.',
    },
    format: { bn: 'ক্যাম্পাস ডকুমেন্টারি + ১০ রিলস', en: 'Campus Film + 10 Reels' },
    image: AGENCY_IMAGES.workEducation,
    imageAlt: {
      bn: 'সকালের আলোয় আধুনিক স্কুল ও ক্যাডেট একাডেমি ক্যাম্পাসের দৃশ্য',
      en: 'Prestigious contemporary school and cadet academy campus in morning light',
    },
  },
  {
    id: 'work-4',
    category: 'showroom_lifestyle',
    categoryLabel: { bn: 'শোরুম ও লাইফস্টাইল', en: 'Showroom & Lifestyle' },
    title: {
      bn: 'প্রিমিয়াম ফার্নিচার ও শোরুম ওয়াক-ইন গ্রোথ ক্যাম্পেইন',
      en: 'Premium Furniture & Showroom Walk-In Growth Campaign',
    },
    sector: { bn: 'রিটেইল ও ফার্নিচার · পাবনা', en: 'Retail & Furniture · Pabna' },
    outcome: {
      bn: 'শোরুম ভিজিট ও সিজনাল অফার কনভার্শন',
      en: 'Consistent Showroom Footfall & Seasonal Conversions',
    },
    summary: {
      bn: 'কাঠের সূক্ষ্ম কারুকাজ, উষ্ণ লাইটিং ও ইন্টেরিয়র স্টাইলিং তুলে ধরে প্রিমিয়াম ক্রেতাদের শোরুমে আসার আগ্রহ তৈরি।',
      en: 'Tactile lighting and refined interior framing that communicates build quality and drives premium showroom visits.',
    },
    format: { bn: 'মাসিক গ্রোথ রিটেনার', en: 'Monthly Growth Retainer' },
    image: AGENCY_IMAGES.workShowroom,
    imageAlt: {
      bn: 'আধুনিক ও প্রিমিয়াম ফার্নিচার শোরুমের ভেতরের দৃশ্য',
      en: 'Luxury contemporary furniture showroom interior with warm brass lighting',
    },
  },
  {
    id: 'work-5',
    category: 'showroom_lifestyle',
    categoryLabel: { bn: 'শোরুম ও লাইফস্টাইল', en: 'Showroom & Lifestyle' },
    title: {
      bn: 'রিভারভিউ রেস্টুরেন্ট ও রিসোর্ট অ্যাম্বিয়েন্স ফিল্ম',
      en: 'Riverview Restaurant & Resort Ambience Showcase',
    },
    sector: { bn: 'হসপিটালিটি · পাবনা', en: 'Hospitality · Pabna' },
    outcome: {
      bn: 'ফ্যামিলি ডাইনিং ও ইভেন্ট বুকিংয়ে ধারাবাহিক বৃদ্ধি',
      en: 'Higher Family Dining & Event Reservations',
    },
    summary: {
      bn: 'সন্ধ্যার নদীর পাড়ের আলোকসজ্জা, সিগনেচার ডিশের সিনেমাটিক ফ্রেম ও প্রশান্তির পরিবেশের অনুভূতিময় ভিডিও প্রোডাকশন।',
      en: 'Dusk riverside lighting, warm culinary framing, and immersive ambience storytelling engineered to fill dining tables.',
    },
    format: { bn: 'অ্যাম্বিয়েন্স ফিল্ম + রিলস প্যাক', en: 'Ambience Film + Reels Pack' },
    image: AGENCY_IMAGES.workHospitality,
    imageAlt: {
      bn: 'সন্ধ্যার আলোয় নদীর পাড়ে আধুনিক রেস্টুরেন্ট ও রিসোর্টের দৃশ্য',
      en: 'Upscale riverside restaurant and resort pavilion illuminated at dusk',
    },
  },
  {
    id: 'work-6',
    category: 'corporate',
    categoryLabel: { bn: 'কর্পোরেট ও প্রজেক্ট', en: 'Corporate & Projects' },
    title: {
      bn: 'কমার্শিয়াল ব্র্যান্ড লঞ্চ ও কর্পোরেট স্টুডিও প্রোডাকশন',
      en: 'Commercial Brand Launch & Corporate Studio Production',
    },
    sector: { bn: 'কর্পোরেট ও কমার্শিয়াল · পাবনা', en: 'Corporate & Commercial · Pabna' },
    outcome: {
      bn: 'প্রথম দিনেই শক্তিশালী ব্র্যান্ড পজিশনিং',
      en: 'Immediate Market Authority From Launch Day',
    },
    summary: {
      bn: 'সিনেমা ক্যামেরা রিগ, কন্ট্রোল্ড স্টুডিও লাইটিং ও বিজনেস-ফার্স্ট স্ক্রিপ্টিংয়ে নির্মিত হাই-ইমপ্যাক্ট কমার্শিয়াল বিজ্ঞাপন ও প্রোফাইল।',
      en: 'Controlled studio lighting, cinema camera rigging, and persuasive launch messaging built for corporate credibility.',
    },
    format: { bn: 'ব্র্যান্ড কমার্শিয়াল + ক্যাম্পেইন', en: 'Brand Commercial + Campaign' },
    image: AGENCY_IMAGES.heroStudio,
    imageAlt: {
      bn: 'প্রফেশনাল সিনেমা ক্যামেরা ও স্টুডিও লাইটিং সেটআপ',
      en: 'Professional cinema camera rig and sculpted tungsten studio lighting setup',
    },
  },
];

export const TRUSTED_CLIENTS: ClientItem[] = [
  {
    id: 'c-1',
    name: 'North Point School & College Pabna',
    sector: { bn: 'শিক্ষা প্রতিষ্ঠান', en: 'Education' },
  },
  {
    id: 'c-2',
    name: 'Palash Cadet Pabna',
    sector: { bn: 'ক্যাডেট একাডেমি', en: 'Cadet Academy' },
  },
  {
    id: 'c-3',
    name: 'Prince International',
    sector: { bn: 'কর্পোরেট ও বাণিজ্য', en: 'Corporate & Trade' },
  },
  {
    id: 'c-4',
    name: 'HATIL Furniture Pabna',
    sector: { bn: 'ফার্নিচার ও শোরুম', en: 'Furniture Showroom' },
  },
  {
    id: 'c-5',
    name: 'Online Corner Pabna',
    sector: { bn: 'ই-কমার্স ও রিটেইল', en: 'E-Commerce & Retail' },
  },
  {
    id: 'c-6',
    name: 'বরেন্দ্র হাউজিং লিমিটেড',
    sector: { bn: 'রিয়েল এস্টেট ও হাউজিং', en: 'Real Estate & Housing' },
  },
  {
    id: 'c-7',
    name: 'লতিফ রিয়েল স্টেট লিমিটেড',
    sector: { bn: 'রিয়েল এস্টেট ডেভেলপমেন্ট', en: 'Real Estate Development' },
  },
  {
    id: 'c-8',
    name: 'ফেয়ার হসপিটাল & ডায়াগনস্টিক সেন্টার',
    sector: { bn: 'হসপিটাল ও ডায়াগনস্টিক', en: 'Hospital & Diagnostics' },
  },
  {
    id: 'c-9',
    name: 'পাবনা রিভারভিউ রেস্টুরেন্ট অ্যান্ড রিসোর্ট',
    sector: { bn: 'রেস্টুরেন্ট ও রিসোর্ট', en: 'Restaurant & Resort' },
  },
];

export const UI_COPY = {
  nav: {
    brandSubtitle: { bn: 'Creative Growth Agency', en: 'Creative Growth Agency' },
    links: {
      philosophy: { bn: 'আমাদের ভাবনা ও কাজ', en: 'How We Work' },
      packages: { bn: 'প্যাকেজ ও প্রাইসিং', en: 'Packages' },
      extras: { bn: 'এক্সট্রা ডিমান্ড', en: 'Extra Demands' },
      gallery: { bn: 'কাজের গ্যালারি', en: 'Gallery' },
      contact: { bn: 'যোগাযোগ', en: 'Contact' },
    },
    whatsappAction: { bn: 'WhatsApp কল / মেসেজ', en: 'WhatsApp Call / Chat' },
    openMenu: { bn: 'মেনু খুলুন', en: 'Open navigation menu' },
    closeMenu: { bn: 'মেনু বন্ধ করুন', en: 'Close navigation menu' },
    switchToLight: { bn: 'লাইট মোড চালু করুন', en: 'Switch to Light Mode' },
    switchToDark: { bn: 'ডার্ক মোড চালু করুন', en: 'Switch to Dark Mode' },
  },
  hero: {
    eyebrow: {
      bn: '১৬+ বছরের সম্মিলিত প্রোডাকশন অভিজ্ঞতা · পাবনা সদর, বাংলাদেশ',
      en: '16+ Years Combined Production Experience · Pabna Sadar, Bangladesh',
    },
    headline: {
      bn: 'আমরা শুধু ভিডিও বানাই না—আমরা গড়ি আপনার ব্যবসার বিশ্বাস, ব্র্যান্ড ভ্যালু ও স্থায়ী গ্রোথ।',
      en: "We Don't Just Make Videos—We Engineer Customer Trust, Brand Authority & Sustainable Business Growth.",
    },
    subheadline: {
      bn: 'GROVIX আপনার প্রতিষ্ঠানের এক্সটার্নাল ক্রিয়েটিভ ও বিজনেস গ্রোথ ডিপার্টমেন্ট হিসেবে কাজ করে—ইন-হাউস টিমের বাড়তি খরচ ও ঝামেলা ছাড়াই বিজনেস সাইকোলজি, মার্কেট রিসার্চ, স্টোরিটেলিং স্ক্রিপ্ট, সিনেমা-গ্রেড প্রোডাকশন এবং কনভার্শন গ্রোথ ফানেল একসাথে নিশ্চিত করে।',
      en: 'GROVIX operates as your external creative and business growth department—uniting buyer psychology, market research, persuasive scripting, cinema-grade production, and conversion funnels without the cost or overhead of an in-house team.',
    },
    primaryCallCta: { bn: 'সরাসরি WhatsApp কল করুন', en: 'Direct WhatsApp Call' },
    primaryMsgCta: { bn: 'WhatsApp-এ মেসেজ দিন', en: 'Message on WhatsApp' },
    secondaryCta: { bn: 'প্যাকেজ ও প্রাইসিং দেখুন', en: 'Explore Packages & Pricing' },
    socialLabel: { bn: 'অফিশিয়াল চ্যানেল', en: 'Official Channels' },
    facebookCta: { bn: 'অফিশিয়াল ফেসবুক পেজ', en: 'Official Facebook Page' },
    studioCaption: {
      bn: 'সিনেমা-গ্রেড প্রোডাকশন স্ট্যান্ডার্ড · পাবনা সদর',
      en: 'Cinema-Grade Production Standard · Pabna Sadar',
    },
    metrics: [
      {
        value: { bn: '১৬+ বছর', en: '16+ Years' },
        label: {
          bn: 'ফিল্মমেকিং, সিনেমাটোগ্রাফি ও প্রোডাকশন অভিজ্ঞতা',
          en: 'Combined filmmaking, cinematography & production mastery',
        },
      },
      {
        value: { bn: '৩০হাজার – ২লক্ষ', en: '30K – 200K BDT' },
        label: {
          bn: 'স্কেলেবল মান্থলি বিজনেস গ্রোথ সিস্টেম',
          en: 'Scalable monthly business growth retainers for Pabna',
        },
      },
      {
        value: { bn: '০% হ্যাসেল', en: '0% Hassle' },
        label: {
          bn: 'বিজনেস থিঙ্কিং থেকে শুট, এডিটিং ও গ্রোথ—সম্পূর্ণ দায়িত্ব আমাদের',
          en: 'From business strategy to shoot, edit & growth—all managed',
        },
      },
    ],
  },
  philosophy: {
    kicker: { bn: 'কৌশল ও কার্যপদ্ধতি', en: 'Strategy & Execution Blueprint' },
    title: {
      bn: 'আমরা বিজনেস নিয়ে যেভাবে ভাবি এবং কাজ করি',
      en: 'How We Think About Business Before Touching a Camera',
    },
    lead: {
      bn: 'সাধারণ ৯০% বিজনেস ভিডিও কেন সেলস আনতে ব্যর্থ হয়? কারণ সেগুলোতে সুন্দর দৃশ্য থাকলেও থাকে না ক্রেতার মনস্তত্ত্ব, বিশ্বাসের প্রমাণ কিংবা কনভার্শন ফানেল। আমরা প্রতিটি প্রজেক্ট শুরু করি আপনার ব্যবসার মূল সমস্যা ও সম্ভাবনার বিশ্লেষণ দিয়ে।',
      en: 'Why do 90% of ordinary business videos fail to generate revenue? Because pretty visuals without buyer psychology, credible proof, or a conversion path only collect passive views. Every GROVIX production begins with commercial diagnosis.',
    },
    failBoxTitle: {
      bn: 'সাধারণ ভিডিও বনাম গ্রোথ-ইঞ্জিনিয়ার্ড ভিডিও',
      en: 'Why 90% of Ordinary Videos Fail to Convert',
    },
    failPoints: {
      bn: [
        'কোনো বিজনেস রিসার্চ ছাড়াই র‍্যান্ডম শুট ও ট্রেন্ডিং মিউজিক',
        'ক্রেতার আসল প্রশ্ন ও দ্বিধার কোনো উত্তর না থাকা',
        'ভিডিও দেখার পর ক্রেতা কী করবেন—তা স্পষ্ট না থাকা',
      ],
      en: [
        'Random camera shoots with zero buyer research or positioning angle',
        'No structured answers to why local buyers hesitate before purchasing',
        'No clear conversion bridge turning viewers into calls or showroom walk-ins',
      ],
    },
    grovixPoints: {
      bn: [
        'ক্যামেরার আগেই মার্কেট গ্যাপ ও বায়ার সাইকোলজি অডিট',
        'বিশ্বাস তৈরির প্রমাণ, শক্তিশালী হুক ও স্পষ্ট ব্র্যান্ড অথরিটি',
        'প্রতিটি ভিডিও সরাসরি কল, ইনবক্স ইনকোয়ারি ও ওয়াক-ইন ফানেলে যুক্ত',
      ],
      en: [
        'Market gap audit and buyer psychology blueprint before production',
        'Trust-first proof architecture, sharp 3-second hooks & visual prestige',
        'Every video wired directly to WhatsApp calls, inbox leads & walk-ins',
      ],
    },
    blueprintHeading: { bn: '৪-ধাপের গ্রোথ ব্লুপ্রিন্ট', en: 'The 4-Step GROVIX Growth Blueprint' },
    comparisonTab: { bn: 'ইন-হাউস টিম বনাম GROVIX', en: 'In-House Team vs. GROVIX' },
    sectorTab: { bn: 'সেক্টর গ্রোথ ম্যাট্রিক্স', en: 'Sector Growth Matrix' },
    comparisonHeaders: {
      criterion: { bn: 'বিবেচ্য বিষয়', en: 'Dimension' },
      inHouse: { bn: 'নিজস্ব ইন-হাউস টিম', en: 'In-House Team' },
      grovix: { bn: 'GROVIX গ্রোথ পার্টনার', en: 'GROVIX Growth Partner' },
    },
    sectorLabels: {
      challenge: { bn: 'মূল চ্যালেঞ্জ', en: 'Core Challenge' },
      system: { bn: 'GROVIX গ্রোথ সিস্টেম', en: 'GROVIX System' },
      outcome: { bn: 'ব্যবসায়িক ফলাফল', en: 'Business Outcome' },
    },
  },
  packages: {
    kicker: { bn: 'স্বচ্ছ ও স্কেলেবল প্রাইসিং', en: 'Transparent & Scalable Pricing' },
    title: {
      bn: 'টেম্পোরারি ক্যাম্পেইন ও মান্থলি বিজনেস গ্রোথ প্যাকেজ',
      en: 'Temporary Campaign & Monthly Business Growth Packages',
    },
    subtitle: {
      bn: 'স্বল্পমেয়াদি ১–৩ দিনের লঞ্চ/ইভেন্ট ক্যাম্পেইন কিংবা ৩০,০০০ থেকে ২,০০,০০০ টাকার পূর্ণাঙ্গ মাসিক গ্রোথ সিস্টেম—প্রতিটি প্যাকেজেই আমাদের বিজনেস থিঙ্কিং ও স্ট্র্যাটেজি অন্তর্ভুক্ত।',
      en: 'Whether you need a focused 1–3 day launch campaign or a full monthly growth retainer from 30,000 to 2,00,000 BDT, strategic business thinking is embedded inside every tier.',
    },
    tabs: {
      all: { bn: 'সব প্যাকেজ দেখুন', en: 'View All Packages' },
      temporary: { bn: 'শর্ট-টার্ম ও টেম্পোরারি (১–৩ দিন)', en: 'Short-Term / Temporary (1–3 Days)' },
      monthly: { bn: 'মান্থলি গ্রোথ (৩০হাজার – ২লক্ষ)', en: 'Monthly Growth (30K – 200K BDT)' },
    },
    tempSectionHeading: {
      bn: 'ক্যাটাগরি A · শর্ট-টার্ম ও টেম্পোরারি প্যাকেজ (১ থেকে ৩ দিন)',
      en: 'Category A · Short-Term & Temporary Packages (1 to 3 Days)',
    },
    tempSectionNote: {
      bn: 'ইভেন্ট, গ্র্যান্ড ওপেনিং, ফ্ল্যাশ অফার বা সিজনাল ক্যাম্পেইনের জন্য এককালীন আলাদা প্রাইসিং।',
      en: 'Standalone one-time pricing for launches, grand openings, events, and seasonal campaigns.',
    },
    monthlySectionHeading: {
      bn: 'ক্যাটাগরি B · মান্থলি বিজনেস গ্রোথ প্যাকেজ (৩০,০০০ – ২,০০,০০০ টাকা)',
      en: 'Category B · Monthly Business Growth Retainers (30,000 – 2,00,000 BDT)',
    },
    monthlySectionNote: {
      bn: 'পাবনার বাজারের উপযোগী ধারাবাহিক ব্র্যান্ড অথরিটি, লিড জেনারেশন এবং ওয়াক-ইন গ্রোথ সিস্টেম।',
      en: 'Tailored for Pabna’s market to build compounding brand authority, leads, and showroom footfall.',
    },
    strategyBadgeTitle: { bn: 'বিজনেস থিঙ্কিং ও স্ট্র্যাটেজি অন্তর্ভুক্ত', en: 'Business Thinking & Strategy Included' },
    bookCta: { bn: 'WhatsApp-এ বুক করুন', en: 'Book via WhatsApp' },
    addToEstimator: { bn: 'এস্টিমেটরে যুক্ত করুন', en: 'Select in Estimator' },
    selectedInEstimator: { bn: 'এস্টিমেটরে নির্বাচিত', en: 'Selected in Estimator' },
  },
  extras: {
    kicker: { bn: 'কাস্টম ডিমান্ড ও অ্যাড-অন সার্ভিস', en: 'Custom Demands & Add-On Rates' },
    title: {
      bn: 'আলাদা ডিমান্ড অনুযায়ী এক্সট্রা সার্ভিস ও চার্জ',
      en: 'Extra Special Demands & Interactive Quotation Estimator',
    },
    subtitle: {
      bn: 'মূল প্যাকেজের সাথে অথবা আলাদাভাবে ড্রোন শুট, ডকুমেন্টারি, প্রেজেন্টার বা অতিরিক্ত রিলস প্রয়োজন হলে পাবনা মার্কেটের স্বচ্ছ রেট প্রযোজ্য। নিচে আপনার পছন্দমতো প্যাকেজ ও এক্সট্রা ডিমান্ড বাছাই করে তাৎক্ষণিক কোটেশন তৈরি করুন।',
      en: 'Need 4K drone aerials, a corporate documentary, an on-camera presenter, or extra Reels alongside a package or standalone? Configure your exact selection below and send an itemized quotation directly via WhatsApp.',
    },
    estimatorTitle: { bn: 'ইন্টার‍্যাক্টিভ প্যাকেজ + এক্সট্রা ডিমান্ড এস্টিমেটর', en: 'Interactive Package + Extra Demand Estimator' },
    basePackageLabel: { bn: '১. বেস প্যাকেজ নির্বাচন করুন (ঐচ্ছিক)', en: '1. Select a Base Package (Optional)' },
    noBasePackage: { bn: 'কোনো বেস প্যাকেজ নয় (শুধু এক্সট্রা সার্ভিস)', en: 'No Base Package (Standalone Extra Demands Only)' },
    extraSelectLabel: { bn: '২. প্রয়োজনীয় এক্সট্রা ডিমান্ড যুক্ত করুন', en: '2. Toggle Required Extra Demands' },
    summaryTitle: { bn: 'আপনার নির্বাচিত কোটেশন সারসংক্ষেপ', en: 'Your Itemized Estimate Summary' },
    emptySummary: {
      bn: 'হিসাব দেখতে বাম পাশ থেকে একটি প্যাকেজ অথবা যেকোনো এক্সট্রা সার্ভিস নির্বাচন করুন।',
      en: 'Select a base package or toggle any extra demand to preview your itemized estimate.',
    },
    totalLabel: { bn: 'আনুমানিক মোট বাজেট', en: 'Estimated Investment' },
    customNote: {
      bn: '+ মেটা অ্যাড ম্যানেজমেন্ট ফি ও অ্যাড স্পেন্ড আলোচনা সাপেক্ষে যুক্ত হবে।',
      en: '+ Meta Ad Management fee & actual ad spend scoped upon consultation.',
    },
    sendQuoteCta: { bn: 'WhatsApp-এ কাস্টম কোটেশন পাঠান', en: 'Send Custom Quotation via WhatsApp' },
    resetCta: { bn: 'রিসেট করুন', en: 'Reset' },
  },
  gallery: {
    kicker: { bn: 'প্রমাণিত প্রোডাকশন মান ও ক্লায়েন্ট আস্থা', en: 'Proven Production Craft & Regional Trust' },
    title: { bn: 'কাজের গ্যালারি ও বিশ্বস্ত ক্লায়েন্ট তালিকা', en: 'Work Gallery & Trusted Regional Clients' },
    subtitle: {
      bn: 'শিক্ষা, হেলথকেয়ার, রিয়েল এস্টেট, ফার্নিচার শোরুম ও হসপিটালিটি—পাবনার শীর্ষস্থানীয় প্রতিষ্ঠানগুলোর জন্য নির্মিত বিজনেস-কেন্দ্রিক ভিজ্যুয়াল ও গ্রোথ ক্যাম্পেইন।',
      en: 'Business-driven films and growth campaigns crafted for leading institutions across education, healthcare, real estate, showrooms, and hospitality in Pabna.',
    },
    driveCta: { bn: 'সম্পূর্ণ পোর্টফোলিও ড্রাইভ দেখুন', en: 'View Full Portfolio Folder (Drive)' },
    clientsHeading: { bn: 'যাঁরা আমাদের ওপর আস্থা রেখেছেন', en: 'Institutions & Brands Who Trust GROVIX' },
    rulesHeading: { bn: 'স্বচ্ছ নিয়মাবলি ও পেমেন্ট পলিসি', en: 'Transparent Rules & Payment Policy' },
    paymentHighlight: {
      bn: 'চুক্তি বা কাজ শুরুর সময় ৫০% অগ্রিম এবং প্রতি মাসের ৫ তারিখের মধ্যে অবশিষ্ট ৫০% পরিশোধযোগ্য।',
      en: '50% advance upon confirmation and remaining 50% payable by the 5th of each month.',
    },
    commitments: {
      bn: [
        {
          title: 'ক্লিয়ার স্ক্রিপ্ট ও প্রি-প্রোডাকশন অনুমোদন',
          text: 'প্রতিটি শুটের আগে বিজনেস অ্যাঙ্গেল, স্ক্রিপ্ট এবং শট প্ল্যান ক্লায়েন্টের অনুমোদন নিয়ে চূড়ান্ত করা হয়।',
        },
        {
          title: 'সময়মতো প্রোডাকশন ও ডেলিভারি কমিটমেন্ট',
          text: 'নির্ধারিত কনটেন্ট ক্যালেন্ডার ও ডেডলাইন অনুযায়ী মানসম্মত ফাইনাল ফাইল সময়মতো হস্তান্তর নিশ্চিত করা হয়।',
        },
        {
          title: 'স্বচ্ছ অ্যাড-অন ও কোনো গোপন চার্জ নেই',
          text: 'চুক্তিভুক্ত প্যাকেজের বাইরে কোনো অতিরিক্ত ডিমান্ড থাকলে কাজ শুরুর আগেই লিখিত রেট নিশ্চিত করা হয়।',
        },
      ],
      en: [
        {
          title: 'Clear Script & Pre-Production Sign-Off',
          text: 'Every business angle, script, and shot plan is reviewed and approved with your team before shoot day.',
        },
        {
          title: 'On-Schedule Delivery Commitment',
          text: 'Structured monthly calendars and priority launch timelines guarantee predictable, deadline-safe delivery.',
        },
        {
          title: 'Zero Hidden Charges',
          text: 'Any specialized add-on outside your signed tier is quoted transparently in advance before execution.',
        },
      ],
    },
  },
  contact: {
    kicker: { bn: 'সরাসরি যোগাযোগ ও কনসাল্টেশন', en: 'Direct Consultation & Inquiry Hub' },
    title: {
      bn: 'আপনার ব্যবসার পরবর্তী গ্রোথ অধ্যায় শুরু করুন আজই',
      en: 'Start Your Next Business Growth Chapter Today',
    },
    subtitle: {
      bn: 'পাবনা সদরে আমাদের টিমের সাথে সরাসরি কথা বলুন—WhatsApp কল, ইনস্ট্যান্ট মেসেজ অথবা নিচের কুইক ইনকোয়ারি ফর্মের মাধ্যমে ১ ক্লিকে যুক্ত হোন।',
      en: 'Connect directly with the GROVIX team in Pabna Sadar via WhatsApp Call, instant message, or our one-click WhatsApp quick inquiry form below.',
    },
    callCardTitle: { bn: 'সরাসরি কল ও WhatsApp হটলাইন', en: 'Direct Call & WhatsApp Hotline' },
    whatsappCallBtn: { bn: 'WhatsApp-এ সরাসরি কল করুন', en: 'Direct WhatsApp Call' },
    directPhoneBtn: { bn: 'ফোনে সরাসরি কল (01764713206)', en: 'Direct Phone Call (01764713206)' },
    whatsappChatBtn: { bn: 'WhatsApp-এ মেসেজ দিন', en: 'Message on WhatsApp' },
    callHelperNote: {
      bn: 'মোবাইল ও ডেস্কটপ—উভয় ডিভাইস থেকেই সরাসরি WhatsApp চ্যাট/কল অথবা ফোন কলে যুক্ত হতে পারবেন।',
      en: 'Works seamlessly on both mobile and desktop — opens WhatsApp instantly or dials our hotline.',
    },
    locationLabel: { bn: 'অফিস লোকেশন', en: 'Agency Location' },
    locationValue: {
      bn: 'পাবনা সদর, পাবনা-৬৬০০, বাংলাদেশ',
      en: 'Pabna Sadar, Pabna-6600, Bangladesh',
    },
    facebookTitle: { bn: 'অফিশিয়াল ফেসবুক কমিউনিটি', en: 'Official Facebook Presence' },
    facebookDesc: {
      bn: 'আমাদের সাম্প্রতিক প্রোডাকশন রিলস ও ক্যাম্পেইন আপডেট দেখতে অফিশিয়াল ফেসবুক পেজ ভিজিট করুন।',
      en: 'Follow our latest commercial reels, behind-the-scenes work, and campaign launches on Facebook.',
    },
    formTitle: { bn: 'কুইক ইনকোয়ারি ফর্ম (১-ক্লিক WhatsApp)', en: 'Quick Inquiry Form (1-Click WhatsApp)' },
    fields: {
      businessName: { bn: 'প্রতিষ্ঠান বা ব্যবসার নাম *', en: 'Institution or Business Name *' },
      businessPlaceholder: {
        bn: 'যেমন: পদ্মা রিয়েল এস্টেট / আধুনিক ডায়াগনস্টিক সেন্টার',
        en: 'e.g., Padma Real Estate / Modern Diagnostic Center',
      },
      sector: { bn: 'ব্যবসার খাত নির্বাচন করুন *', en: 'Select Your Industry Sector *' },
      sectorPlaceholder: { bn: 'একটি খাত বাছাই করুন', en: 'Choose an industry sector' },
      packageChoice: { bn: 'আগ্রহী প্যাকেজ বা ডিমান্ড', en: 'Preferred Package or Extra Demand' },
      message: { bn: 'আপনার প্রয়োজন বা লক্ষ্য সংক্ষেপে লিখুন *', en: 'Briefly describe your goals or requirements *' },
      messagePlaceholder: {
        bn: 'যেমন: আমাদের নতুন শোরুমের জন্য মাসিক গ্রোথ প্যাকেজ ও ড্রোন শুট নিয়ে কথা বলতে চাই...',
        en: 'e.g., We want to discuss a monthly growth package and 4K drone shoot for our showroom...',
      },
    },
    sectors: [
      { value: 'Real Estate & Housing', bn: 'রিয়েল এস্টেট ও হাউজিং প্রজেক্ট', en: 'Real Estate & Housing Project' },
      { value: 'Hospital & Healthcare', bn: 'হসপিটাল, ডায়াগনস্টিক ও চিকিৎসক', en: 'Hospital, Diagnostics & Doctor' },
      { value: 'School & Education', bn: 'স্কুল, কলেজ ও ক্যাডেট একাডেমি', en: 'School, College & Cadet Academy' },
      { value: 'Showroom & Retail', bn: 'শোরুম, ফার্নিচার ও রিটেইল', en: 'Showroom, Furniture & Retail' },
      { value: 'Restaurant & Hospitality', bn: 'রেস্টুরেন্ট, রিসোর্ট ও হসপিটালিটি', en: 'Restaurant, Resort & Hospitality' },
      { value: 'Corporate & Industrial', bn: 'কর্পোরেট, ইন্ডাস্ট্রিয়াল ও অন্যান্য', en: 'Corporate, Industrial & Other' },
    ],
    submitBtn: { bn: 'WhatsApp-এ ইনকোয়ারি পাঠান', en: 'Launch Inquiry on WhatsApp' },
    confirmedTitle: { bn: 'আপনার WhatsApp মেসেজ প্রস্তুত!', en: 'Your WhatsApp Inquiry Is Ready!' },
    confirmedText: {
      bn: 'নিচের বাটনে ক্লিক করে সরাসরি 01764713206 নম্বরে মেসেজটি পাঠান অথবা তথ্য পরিবর্তন করুন।',
      en: 'Click below to send your pre-formatted brief directly to 01764713206, or edit your inquiry.',
    },
    openWhatsappNow: { bn: 'এখনই WhatsApp খুলুন', en: 'Open WhatsApp Now' },
    editInquiry: { bn: 'তথ্য পরিবর্তন করুন', en: 'Edit Inquiry' },
  },
  callModal: {
    title: { bn: 'সরাসরি যোগাযোগ করুন — GROVIX', en: 'Direct Connection — GROVIX' },
    subtitle: {
      bn: 'পাবনা সদর · হটলাইন ও WhatsApp: 01764713206',
      en: 'Pabna Sadar · Hotline & WhatsApp: 01764713206',
    },
    optionWhatsappCall: {
      title: { bn: 'WhatsApp কল / ভয়েস চ্যাট খুলুন', en: 'Open WhatsApp Call / Chat' },
      desc: {
        bn: 'সরাসরি wa.me/8801764713206 ওপেন হবে — সেখান থেকে ১ ট্যাপে WhatsApp কল বা মেসেজ করতে পারবেন।',
        en: 'Opens wa.me/8801764713206 directly so you can tap WhatsApp voice call or send a message immediately.',
      },
      cta: { bn: 'WhatsApp-এ যান', en: 'Open WhatsApp' },
    },
    optionDirectPhone: {
      title: { bn: 'সরাসরি মোবাইল ফোন কল করুন', en: 'Direct Mobile Phone Call' },
      desc: {
        bn: '+880 1764-713206 নম্বরে সরাসরি কল ডায়াল করতে নিচে ক্লিক করুন।',
        en: 'Dial +880 1764-713206 directly from your phone or calling app.',
      },
      cta: { bn: 'কল করুন (+880 1764-713206)', en: 'Dial +880 1764-713206' },
    },
    close: { bn: 'বন্ধ করুন', en: 'Close' },
  },
  floating: {
    toggleLabel: { bn: 'WhatsApp কুইক অ্যাকশন', en: 'WhatsApp Quick Actions' },
    call: { bn: 'WhatsApp কল', en: 'WhatsApp Call' },
    message: { bn: 'WhatsApp মেসেজ', en: 'WhatsApp Message' },
  },
  footer: {
    description: {
      bn: 'পাবনা সদরের প্রিমিয়ার ভিডিও প্রোডাকশন ও বিজনেস গ্রোথ এজেন্সি—ব্যবসায়িক মনস্তত্ত্ব, সিনেমা-গ্রেড প্রোডাকশন ও স্থায়ী ব্র্যান্ড গ্রোথের বিশ্বস্ত পার্টনার।',
      en: 'Premier Video Production & Business Growth Agency based in Pabna Sadar, Bangladesh — engineering customer trust, brand authority, and measurable growth.',
    },
    quickLinks: { bn: 'দ্রুত নেভিগেশন', en: 'Quick Navigation' },
    officialInfo: { bn: 'অফিশিয়াল যোগাযোগ', en: 'Official Contact' },
    copyright: {
      bn: '© ২০২৬ GROVIX Creative Growth Agency. সর্বস্বত্ব সংরক্ষিত।',
      en: '© 2026 GROVIX Creative Growth Agency. All rights reserved.',
    },
  },
} as const;
