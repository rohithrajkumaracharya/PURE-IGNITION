import { useEffect } from 'react';
import { X, ArrowLeft, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG, type Language, type ServiceId } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import { buildWhatsAppUrl, formatPriceLabel } from '../utils/studioLogic';
import { trackEvent } from '../utils/analytics';

interface ServiceDetailDrawerProps {
  serviceId: ServiceId | null;
  t: TranslationBundle;
  lang: Language;
  onClose: () => void;
  onEnquire: (serviceId: ServiceId) => void;
}

export function ServiceDetailDrawer({
  serviceId,
  t,
  lang,
  onClose,
  onEnquire,
}: ServiceDetailDrawerProps) {
  useEffect(() => {
    if (!serviceId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [serviceId, onClose]);

  if (!serviceId) return null;

  const service = STUDIO_CONFIG.services.find((s) => s.id === serviceId);
  if (!service) return null;

  const content = t.services[serviceId];
  const whatsappUrl = buildWhatsAppUrl({ serviceName: content.title, lang });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={t.drawer.backToServices}
        onClick={onClose}
        className="absolute inset-0 bg-[#0B0B0D]/80 backdrop-blur-sm cursor-default"
      />

      {/* Left slide-in detail panel matching reference spec */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#141417] border-r border-[rgba(245,242,235,0.14)] overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[rgba(245,242,235,0.1)] bg-[#141417]/95 backdrop-blur-sm px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A9A49A] hover:text-[#F5F2EB] transition-colors min-h-[40px]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.drawer.backToServices}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.drawer.backToServices}
            className="inline-flex items-center justify-center rounded-sm border border-[rgba(245,242,235,0.16)] p-2 text-[#F5F2EB] hover:border-[#F5F2EB] min-h-[40px] min-w-[40px]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 px-6 py-7 space-y-8">
          <div>
            <p className="text-xs font-mono tabular-nums text-[#FF6A1A]">
              {service.index}
              <span className="mx-2 text-[#F5F2EB]/25" aria-hidden="true">·</span>
              <span className="font-sans text-[#A9A49A]">{content.subtitle}</span>
            </p>
            <h2
              id="service-drawer-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F2EB]"
            >
              {content.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D6D1C7]">
              {content.summary}
            </p>
          </div>

          {/* Key facts grid */}
          <div className="grid grid-cols-2 gap-y-5 gap-x-6 border-y border-[rgba(245,242,235,0.1)] py-5">
            <div>
              <p className="text-xs text-[#A9A49A]">{t.drawer.pricing}</p>
              <p className="mt-1 text-sm font-semibold text-[#F5F2EB]">
                {formatPriceLabel(service.startingPriceINR, lang)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#A9A49A]">{t.drawer.duration}</p>
              <p className="mt-1 text-sm font-semibold text-[#F5F2EB]">
                {service.durationLabel ?? t.drawer.durationPending}
              </p>
            </div>
            {service.durabilityRange && (
              <div>
                <p className="text-xs text-[#A9A49A]">{t.drawer.durability}</p>
                <p className="mt-1 text-sm font-semibold text-[#F5F2EB] tabular-nums">
                  {service.durabilityRange[lang]}
                </p>
              </div>
            )}
            <div className={service.durabilityRange ? '' : 'col-span-2'}>
              <p className="text-xs text-[#A9A49A]">{t.drawer.location}</p>
              <p className="mt-1 text-sm font-semibold text-[#F5F2EB]">{content.locationLabel}</p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#F5F2EB]">
              {t.drawer.includedHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#D6D1C7]">
              {content.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-2 shrink-0 bg-[#FF6A1A]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#F5F2EB]">
              {t.drawer.processHeading}
            </h3>
            <ol className="mt-3 space-y-3 text-sm leading-relaxed text-[#D6D1C7]">
              {content.process.map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#FF6A1A] mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#F5F2EB]">
              {t.drawer.careHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A9A49A]">
              {content.care.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#F5F2EB]/40" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky action footer */}
        <div className="sticky bottom-0 z-20 border-t border-[rgba(245,242,235,0.12)] bg-[#141417]/95 backdrop-blur-sm p-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onEnquire(serviceId)}
            className="flex-1 rounded-sm bg-[#FF6A1A] px-5 py-3 text-sm font-semibold text-[#0B0B0D] hover:bg-[#FF7E38] transition-colors min-h-[48px] whitespace-nowrap"
          >
            {t.drawer.bookCta}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'drawer', service: serviceId })}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[rgba(245,242,235,0.24)] px-5 py-3 text-sm font-medium text-[#F5F2EB] hover:border-[#F5F2EB] transition-colors min-h-[48px] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.drawer.whatsappCta}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
