import { useState } from 'react';
import { Menu, Moon, PhoneCall, Sun, X } from 'lucide-react';
import { UI_COPY } from '../data/content';
import type { Language, Theme } from '../types/agency';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  lang: Language;
  theme: Theme;
  onToggleLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onOpenCallModal: () => void;
}

export function Navbar({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onOpenCallModal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#philosophy', label: UI_COPY.nav.links.philosophy[lang] },
    { href: '#packages', label: UI_COPY.nav.links.packages[lang] },
    { href: '#extras', label: UI_COPY.nav.links.extras[lang] },
    { href: '#gallery', label: UI_COPY.nav.links.gallery[lang] },
    { href: '#contact', label: UI_COPY.nav.links.contact[lang] },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-[#F8F7F4]/92 backdrop-blur-md transition-colors duration-200 dark:border-white/10 dark:bg-[#0B0E14]/92">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Left: Geometric Emblem + GROVIX Brand Lockup */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] sm:gap-2.5"
          aria-label="GROVIX Creative Growth Agency"
        >
          <BrandMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <span className="flex flex-col leading-none">
            <span className="font-en text-base font-extrabold tracking-tight text-[#11151E] whitespace-nowrap sm:text-lg dark:text-[#F4F6FA]">
              GROVIX
            </span>
            <span className="hidden font-en text-[10px] font-medium tracking-[0.11em] text-neutral-600 whitespace-nowrap sm:block lg:hidden xl:block dark:text-neutral-400">
              {UI_COPY.nav.brandSubtitle[lang]}
            </span>
          </span>
        </a>

        {/* Center: Clean Single-Line Navigation Links (visible on laptops 1024px+ and desktops) */}
        <nav
          aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Primary Navigation'}
          className="hidden items-center gap-3.5 lg:flex xl:gap-6"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-medium text-neutral-700 transition-colors duration-150 hover:text-[#11151E] hover:underline hover:decoration-[#D4AF37] hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] xl:text-sm dark:text-neutral-300 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Language Switcher + Dark/Light Toggle + Emerald WhatsApp CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher: বাংলা | EN */}
          <div
            role="group"
            aria-label={lang === 'bn' ? 'ভাষা পরিবর্তন করুন' : 'Switch language'}
            className="flex items-center rounded-lg border border-neutral-300/90 bg-white p-0.5 dark:border-white/15 dark:bg-[#131822]"
          >
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`font-bn min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:min-h-[32px] ${
                lang === 'bn'
                  ? 'bg-[#11151E] text-white dark:bg-[#D4AF37] dark:text-[#0B0E14]'
                  : 'text-neutral-700 hover:text-[#11151E] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`font-en min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:min-h-[32px] ${
                lang === 'en'
                  ? 'bg-[#11151E] text-white dark:bg-[#D4AF37] dark:text-[#0B0E14]'
                  : 'text-neutral-700 hover:text-[#11151E] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? UI_COPY.nav.switchToLight[lang] : UI_COPY.nav.switchToDark[lang]
            }
            title={
              theme === 'dark' ? UI_COPY.nav.switchToLight[lang] : UI_COPY.nav.switchToDark[lang]
            }
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-300/90 bg-white text-neutral-800 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#9A7210] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/15 dark:bg-[#131822] dark:text-[#D4AF37] dark:hover:border-[#D4AF37]/70"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Direct WhatsApp Action Button (Desktop/Tablet) */}
          <button
            type="button"
            onClick={onOpenCallModal}
            className="hidden shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#059669] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] sm:inline-flex xl:px-4 dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.nav.whatsappAction[lang]}</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? UI_COPY.nav.closeMenu[lang] : UI_COPY.nav.openMenu[lang]}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-300/90 bg-white text-neutral-900 transition-colors duration-150 hover:border-[#D4AF37] lg:hidden dark:border-white/15 dark:bg-[#131822] dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-neutral-200 bg-[#F8F7F4] px-4 pt-2 pb-5 shadow-xl lg:hidden dark:border-white/10 dark:bg-[#0B0E14]"
        >
          <nav
            aria-label={lang === 'bn' ? 'মোবাইল নেভিগেশন' : 'Mobile Navigation'}
            className="flex flex-col divide-y divide-neutral-200/80 dark:divide-white/10"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[48px] items-center text-base font-medium text-neutral-800 transition-colors hover:text-[#9A7210] dark:text-neutral-200 dark:hover:text-[#D4AF37]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-neutral-200/80 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCallModal();
              }}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#061812] dark:hover:bg-[#34D399]"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.nav.whatsappAction[lang]}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
