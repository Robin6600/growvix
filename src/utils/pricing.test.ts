import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEstimatorWhatsAppUrl,
  buildInquiryWhatsAppUrl,
  buildPackageWhatsAppUrl,
  calculateEstimate,
  formatBDT,
  formatIndianNumber,
  validateInquiryForm,
} from './pricing';
import { PACKAGES } from '../data/content';

test('formatIndianNumber formats lakh and thousand amounts accurately', () => {
  assert.equal(formatIndianNumber(12000), '12,000');
  assert.equal(formatIndianNumber(55000), '55,000');
  assert.equal(formatIndianNumber(100000), '1,00,000');
  assert.equal(formatIndianNumber(200000), '2,00,000');
});

test('formatBDT outputs localized Bangla and English currency strings', () => {
  assert.equal(formatBDT(30000, 'bn'), '৩০,০০০ টাকা');
  assert.equal(formatBDT(200000, 'bn'), '২,০০,০০০ টাকা');
  assert.equal(formatBDT(100000, 'en'), '1,00,000 BDT');
});

test('calculateEstimate computes base monthly package + variable and per-unit add-ons', () => {
  const result = calculateEstimate(
    {
      basePackageId: 'monthly-growth', // 55,000
      selectedExtraIds: ['extra-drone', 'extra-reels', 'extra-ads'], // drone 5k-12k, 3 reels = 4.5k, ads custom
      extraReelsQty: 3,
      extraGraphicsQty: 2,
    },
    'en'
  );

  assert.equal(result.isEmpty, false);
  assert.equal(result.basePackage?.id, 'monthly-growth');
  assert.equal(result.minTotal, 55000 + 5000 + 4500);
  assert.equal(result.maxTotal, 55000 + 12000 + 4500);
  assert.equal(result.hasCustomQuoteItem, true);
  assert.equal(result.items.length, 4);
});

test('calculateEstimate supports standalone temporary or extra-only quotes', () => {
  const emptyResult = calculateEstimate(
    {
      basePackageId: null,
      selectedExtraIds: [],
      extraReelsQty: 2,
      extraGraphicsQty: 4,
    },
    'bn'
  );
  assert.equal(emptyResult.isEmpty, true);
  assert.equal(emptyResult.minTotal, 0);

  const standalone = calculateEstimate(
    {
      basePackageId: null,
      selectedExtraIds: ['extra-presenter', 'extra-graphics'],
      extraReelsQty: 1,
      extraGraphicsQty: 6,
    },
    'bn'
  );
  assert.equal(standalone.isEmpty, false);
  assert.equal(standalone.minTotal, 3000 + 3000);
  assert.equal(standalone.maxTotal, 8000 + 3000);
});

test('WhatsApp URL builders target 8801764713206 and encode active language package details', () => {
  const tempPkg = PACKAGES.find((p) => p.id === 'temp-3-day')!;
  const urlBn = buildPackageWhatsAppUrl(tempPkg, 'bn');
  const urlEn = buildPackageWhatsAppUrl(tempPkg, 'en');

  assert.ok(urlBn.startsWith('https://wa.me/8801764713206?text='));
  assert.ok(decodeURIComponent(urlBn).includes('৩-দিনের গ্র্যান্ড লঞ্চ'));
  assert.ok(decodeURIComponent(urlBn).includes('৩৫,০০০ টাকা'));

  assert.ok(urlEn.startsWith('https://wa.me/8801764713206?text='));
  assert.ok(decodeURIComponent(urlEn).includes('3-Day Grand Launch'));
  assert.ok(decodeURIComponent(urlEn).includes('35,000 BDT'));
});

test('buildEstimatorWhatsAppUrl and buildInquiryWhatsAppUrl format clean itemized briefs', () => {
  const summary = calculateEstimate(
    {
      basePackageId: 'temp-1-day',
      selectedExtraIds: ['extra-drone'],
      extraReelsQty: 2,
      extraGraphicsQty: 4,
    },
    'en'
  );
  const estUrl = buildEstimatorWhatsAppUrl(summary, 'en');
  const decodedEst = decodeURIComponent(estUrl);
  assert.ok(decodedEst.includes('1-Day Express Shoot & Promo Pack'));
  assert.ok(decodedEst.includes('4K Drone / Aerial Cinematography'));
  assert.ok(decodedEst.includes('17,000 – 24,000 BDT'));

  const inquiryUrl = buildInquiryWhatsAppUrl(
    {
      businessName: 'Padma Diagnostics',
      sector: 'Hospital & Healthcare',
      packageChoice: 'Growth Accelerator',
      message: 'Need monthly video strategy and reels for our clinic.',
    },
    'en'
  );
  assert.ok(decodeURIComponent(inquiryUrl).includes('Padma Diagnostics'));
});

test('validateInquiryForm rejects empty/short inputs and accepts valid briefs', () => {
  const invalid = validateInquiryForm(
    { businessName: '', sector: '', packageChoice: '', message: 'Hi' },
    'en'
  );
  assert.ok(invalid.businessName);
  assert.ok(invalid.sector);
  assert.ok(invalid.message);

  const valid = validateInquiryForm(
    {
      businessName: 'Pabna Retail House',
      sector: 'Showroom & Retail',
      packageChoice: 'Starter Business Growth',
      message: 'We want to book a monthly video growth package for our showroom.',
    },
    'bn'
  );
  assert.deepEqual(valid, {});
});
