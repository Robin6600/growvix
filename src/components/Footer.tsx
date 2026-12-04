import { ExternalLink } from 'lucide-react';
import {
  DIRECT_TEL_LINK,
  DIRECT_WHATSAPP_BASE,
  DISPLAY_PHONE,
  FACEBOOK_PAGE_URL,
  INTL_PHONE,
  PORTFOLIO_DRIVE_URL,
} from '../data/config';
import { UI_COPY } from '../data/content';
import type { Language } from '../types/agency';
import { BrandMark } from './BrandMark';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const navLinks = [
    { href: '#philosophy', label: UI_COPY.nav.links.philosophy[lang] },
    { href: '#packages', label: UI_COPY.nav.links.packages[lang] },
    { href: '#extras', label: UI_COPY.nav.links.extras[lang] },
    { href: '#gallery', label: UI_COPY.nav.links.gallery[lang] },
    { href: '#contact', label: UI_COPY.nav.links.contact[lang] },
  ];

  return (
    <footer className="border-t border-neutral-200 bg-white py-14 dark:border-white/10 dark:bg-[#080A0F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-9 w-9 shrink-0" />
              <span className="flex flex-col leading-none">
                <span className="font-en text-lg font-extrabold tracking-tight text-[#11151E] dark:text-white">
                  GROVIX
                </span>
                <span className="font-en text-[10px] font-medium tracking-[0.12em] text-neutral-600 dark:text-neutral-400">
                  Creative Growth Agency
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-neutral-600 dark:text-neutral-400">
              {UI_COPY.footer.description[lang]}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold">
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#11151E] transition-colors hover:text-[#9A7210] dark:text-neutral-200 dark:hover:text-[#D4AF37]"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                </svg>
                <span>{UI_COPY.hero.facebookCta[lang]}</span>
              </a>
              <span aria-hidden="true" className="text-neutral-400">
                ·
              </span>
              <a
                href={PORTFOLIO_DRIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#11151E] transition-colors hover:text-[#9A7210] dark:text-neutral-200 dark:hover:text-[#D4AF37]"
              >
                <span>{UI_COPY.gallery.driveCta[lang]}</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#11151E] dark:text-white">
              {UI_COPY.footer.quickLinks[lang]}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-neutral-600 transition-colors hover:text-[#9A7210] dark:text-neutral-400 dark:hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Info */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-[#11151E] dark:text-white">
              {UI_COPY.footer.officialInfo[lang]}
            </h3>
            <dl className="mt-4 space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
              <div>
                <dt className="sr-only">Brand</dt>
                <dd className="font-semibold text-[#11151E] dark:text-white">
                  GROVIX Creative Growth Agency
                </dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd className="tabular-nums">
                  <a
                    href={DIRECT_TEL_LINK}
                    className="hover:text-[#9A7210] dark:hover:text-[#D4AF37]"
                  >
                    Hotline: {DISPLAY_PHONE} ({INTL_PHONE})
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">WhatsApp</dt>
                <dd>
                  <a
                    href={DIRECT_WHATSAPP_BASE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#059669] hover:underline dark:text-[#10B981]"
                  >
                    WhatsApp Direct: 01764713206
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Location</dt>
                <dd>{UI_COPY.contact.locationValue[lang]}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-200 pt-6 text-xs text-neutral-600 dark:border-white/10 dark:text-neutral-400">
          <p>{UI_COPY.footer.copyright[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
