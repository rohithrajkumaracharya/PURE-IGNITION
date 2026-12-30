import { useState, useEffect } from 'react';
import type { Language, ServiceId } from './config/studio';
import { TRANSLATIONS } from './data/translations';
import { trackEvent } from './utils/analytics';
import { shouldSkipIntro } from './utils/introSequence';
import { OpeningSequence } from './components/OpeningSequence';
import { SmoothScrollProvider, useSmoothScroll } from './components/SmoothScroll';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ChapterRail } from './components/ChapterRail';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProtectionLayersSection } from './components/ProtectionLayersSection';
import { ServicesSection } from './components/ServicesSection';
import { PpfComparisonSection } from './components/PpfComparisonSection';
import { ServiceDetailDrawer } from './components/ServiceDetailDrawer';
import { ProcessSection } from './components/ProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PrivacyDialog } from './components/PrivacyDialog';

function AppShell() {
  const { scrollToElement, scrollToY } = useSmoothScroll();
  const [lang, setLang] = useState<Language>('en');
  const [drawerServiceId, setDrawerServiceId] = useState<ServiceId | null>(null);
  const [enquiryServiceId, setEnquiryServiceId] = useState<ServiceId>('ppf');
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !shouldSkipIntro({
      search: window.location.search,
      prefersReducedMotion,
    });
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleToggleLanguage = (next: Language) => {
    if (next === lang) return;
    setLang(next);
    trackEvent('language_toggle', { lang: next });
  };

  const handleSelectService = (id: ServiceId) => {
    setDrawerServiceId(id);
    setEnquiryServiceId(id);
    trackEvent('service_view', { service: id });
  };

  const scrollToContact = () => {
    scrollToElement('contact');
  };

  const handleEnquireFromDrawer = (id: ServiceId) => {
    setEnquiryServiceId(id);
    setDrawerServiceId(null);
    setTimeout(() => {
      scrollToElement('contact');
    }, 60);
  };

  const handleReplayIntro = () => {
    scrollToY(0, true);
    setShowIntro(true);
  };

  // Context for the floating WhatsApp button: open drawer service or last selected service
  const floatingServiceContext = drawerServiceId ?? enquiryServiceId;

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F2EB] overflow-x-clip">
      {showIntro && (
        <OpeningSequence lang={lang} onComplete={() => setShowIntro(false)} />
      )}

      <ScrollProgressBar />
      <ChapterRail t={t} />

      <Header
        t={t}
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        onBookClick={scrollToContact}
      />

      <main>
        <HeroSection
          t={t}
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
          onBookClick={scrollToContact}
        />

        <ProtectionLayersSection t={t} onSelectService={handleSelectService} />

        <ServicesSection
          t={t}
          lang={lang}
          activeServiceId={drawerServiceId}
          onSelectService={handleSelectService}
        />

        <PpfComparisonSection
          t={t}
          lang={lang}
          onEnquirePpf={() => handleEnquireFromDrawer('ppf')}
        />

        <ProcessSection t={t} />

        {/* Hidden automatically while studio review list is empty */}
        <ReviewsSection t={t} />

        <FaqSection t={t} />

        <ContactSection
          t={t}
          lang={lang}
          preselectedServiceId={enquiryServiceId}
          onServiceChange={setEnquiryServiceId}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <Footer
        t={t}
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      <FloatingWhatsApp t={t} lang={lang} activeServiceId={floatingServiceContext} />

      <ServiceDetailDrawer
        serviceId={drawerServiceId}
        t={t}
        lang={lang}
        onClose={() => setDrawerServiceId(null)}
        onEnquire={handleEnquireFromDrawer}
      />

      <PrivacyDialog open={privacyOpen} t={t} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <AppShell />
    </SmoothScrollProvider>
  );
}
