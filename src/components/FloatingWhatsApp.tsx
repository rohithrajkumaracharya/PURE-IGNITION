import { MessageCircle } from 'lucide-react';
import type { Language, ServiceId } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/studioLogic';
import { trackEvent } from '../utils/analytics';

interface FloatingWhatsAppProps {
  t: TranslationBundle;
  lang: Language;
  activeServiceId: ServiceId | null;
}

export function FloatingWhatsApp({ t, lang, activeServiceId }: FloatingWhatsAppProps) {
  const serviceName = activeServiceId ? t.services[activeServiceId].title : undefined;
  const href = buildWhatsAppUrl({ serviceName, lang });
  const ariaLabel = serviceName
    ? `${t.floatingWhatsApp.ariaPrefix} ${serviceName}`
    : t.floatingWhatsApp.label;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() =>
        trackEvent('whatsapp_click', {
          source: 'floating',
          service: activeServiceId ?? 'general',
        })
      }
      className="fixed bottom-4 right-4 z-30 inline-flex items-center justify-center gap-2 rounded-sm bg-[#FF6A1A] p-3 sm:px-4 sm:py-2.5 text-sm font-semibold text-[#0B0B0D] shadow-lg hover:bg-[#FF7E38] transition-colors min-h-[48px] min-w-[48px] sm:min-h-[44px] whitespace-nowrap"
    >
      <MessageCircle className="h-5 w-5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{t.floatingWhatsApp.label}</span>
    </a>
  );
}
