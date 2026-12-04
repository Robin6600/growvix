import { useEffect, useState } from 'react';
import { CallActionModal } from './components/CallActionModal';
import { ContactSection } from './components/ContactSection';
import { ExtrasEstimatorSection } from './components/ExtrasEstimatorSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { PhilosophySection } from './components/PhilosophySection';
import { WorkGallerySection } from './components/WorkGallerySection';
import type { EstimatorSelection, Language, Theme } from './types/agency';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('grovix-lang');
    if (saved === 'en' || saved === 'bn') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'bn';
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('grovix-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [estimatorSelection, setEstimatorSelection] = useState<EstimatorSelection>({
    basePackageId: 'monthly-growth',
    selectedExtraIds: [],
    extraReelsQty: 2,
    extraGraphicsQty: 4,
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.setAttribute('data-lang', lang);
    try {
      localStorage.setItem('grovix-lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('grovix-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectPackageForEstimator = (packageId: string) => {
    setEstimatorSelection((prev) => ({
      ...prev,
      basePackageId: packageId,
    }));
    const extrasSection = document.getElementById('extras');
    if (extrasSection) {
      extrasSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#11151E] transition-colors duration-200 dark:bg-[#0B0E14] dark:text-[#F4F6FA]">
      <Navbar
        lang={lang}
        theme={theme}
        onToggleLang={setLang}
        onToggleTheme={handleToggleTheme}
        onOpenCallModal={() => setIsCallModalOpen(true)}
      />

      <main>
        <HeroSection lang={lang} onOpenCallModal={() => setIsCallModalOpen(true)} />
        <PhilosophySection lang={lang} />
        <PackagesSection
          lang={lang}
          selectedEstimatorPackageId={estimatorSelection.basePackageId}
          onSelectForEstimator={handleSelectPackageForEstimator}
        />
        <ExtrasEstimatorSection
          lang={lang}
          selection={estimatorSelection}
          onChangeSelection={setEstimatorSelection}
        />
        <WorkGallerySection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <FloatingWhatsApp lang={lang} onOpenCallModal={() => setIsCallModalOpen(true)} />

      <CallActionModal
        isOpen={isCallModalOpen}
        lang={lang}
        onClose={() => setIsCallModalOpen(false)}
      />
    </div>
  );
}
