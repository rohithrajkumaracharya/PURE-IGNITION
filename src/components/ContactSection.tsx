import { useState, useEffect, type FormEvent } from 'react';
import { Phone, MessageCircle, MapPin, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { STUDIO_CONFIG, type Language, type ServiceId } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import {
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
  formatHoursLabel,
  hasValidationErrors,
  isServiceDoorstepEligible,
  validateEnquiry,
  type EnquiryValidationErrors,
} from '../utils/studioLogic';
import { trackEvent } from '../utils/analytics';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  t: TranslationBundle;
  lang: Language;
  preselectedServiceId: ServiceId;
  onServiceChange: (id: ServiceId) => void;
  onOpenPrivacy: () => void;
}

export function ContactSection({
  t,
  lang,
  preselectedServiceId,
  onServiceChange,
  onOpenPrivacy,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [visitMode, setVisitMode] = useState<'studio' | 'callback' | 'doorstep'>('studio');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submittedMessageUrl, setSubmittedMessageUrl] = useState<string | null>(null);

  const doorstepAllowed = isServiceDoorstepEligible(preselectedServiceId);

  useEffect(() => {
    if (!doorstepAllowed && visitMode === 'doorstep') {
      setVisitMode('studio');
    }
  }, [doorstepAllowed, visitMode]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const input = {
      name,
      mobile,
      serviceId: preselectedServiceId,
      vehicleModel,
      visitMode,
      consent,
    };
    const nextErrors = validateEnquiry(input, lang);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    const serviceTitle = t.services[preselectedServiceId].title;
    const message = buildEnquiryWhatsAppMessage(input, serviceTitle, lang);
    const waUrl = buildWhatsAppUrl({ customMessage: message, lang });
    setSubmittedMessageUrl(waUrl);

    trackEvent('enquiry_submit', {
      service: preselectedServiceId,
      visitMode,
      lang,
    });
  };

  const resetForm = () => {
    setSubmittedMessageUrl(null);
    setName('');
    setMobile('');
    setVehicleModel('');
    setVisitMode('studio');
    setConsent(false);
    setErrors({});
  };

  const directWhatsAppUrl = buildWhatsAppUrl({
    serviceName: t.services[preselectedServiceId].title,
    lang,
  });

  return (
    <section
      id="contact"
      className="bg-[#111114] border-t border-[rgba(245,242,235,0.08)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="up" className="max-w-2xl pb-12">
          <p className="text-sm font-medium text-[#FF6A1A]">{t.contactSection.kicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB]">
            {t.contactSection.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A9A49A]">
            {t.contactSection.subheading}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Studio details & directions card */}
          <Reveal
            variant="left"
            delayMs={60}
            className="lg:col-span-5 flex flex-col justify-between gap-8 rounded-sm border border-[rgba(245,242,235,0.1)] bg-[#0B0B0D] p-6 sm:p-8"
          >
            <div className="space-y-6">
              <div>
                <p className="text-xs text-[#A9A49A]">{t.contactSection.studioNameLabel}</p>
                <p className="mt-1 font-display text-xl font-bold text-[#F5F2EB]">
                  {STUDIO_CONFIG.brandName}
                </p>
                <p className="text-sm text-[#A9A49A]">{STUDIO_CONFIG.subtitle}</p>
              </div>

              <div className="border-t border-[rgba(245,242,235,0.08)] pt-5">
                <p className="text-xs text-[#A9A49A]">{t.contactSection.addressLabel}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F2EB]">
                  {STUDIO_CONFIG.address}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[rgba(245,242,235,0.08)] pt-5">
                <div>
                  <p className="text-xs text-[#A9A49A]">{t.contactSection.phoneLabel}</p>
                  <a
                    href={`tel:${STUDIO_CONFIG.phoneE164}`}
                    onClick={() => trackEvent('call_click', { source: 'contact' })}
                    className="mt-1.5 inline-block font-mono text-sm font-medium text-[#F5F2EB] hover:text-[#FF6A1A] transition-colors tabular-nums"
                  >
                    {STUDIO_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-[#A9A49A]">{t.contactSection.hoursLabel}</p>
                  <p className="mt-1.5 text-sm text-[#D6D1C7]">
                    {formatHoursLabel(STUDIO_CONFIG.openingHours, lang)}
                  </p>
                </div>
              </div>

              {/* Architectural Mysuru location card */}
              <a
                href={STUDIO_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { source: 'map_card' })}
                className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-sm border border-[rgba(245,242,235,0.12)] bg-[#141417] p-4 hover:border-[#FF6A1A] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#FF6A1A] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F2EB]">
                      {t.contactSection.mapCardTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A9A49A]">
                      {t.contactSection.mapCardSub}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#A9A49A] group-hover:text-[#FF6A1A] transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${STUDIO_CONFIG.phoneE164}`}
                  onClick={() => trackEvent('call_click', { source: 'contact_cta' })}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-[#F5F2EB] px-4 py-3 text-sm font-semibold text-[#0B0B0D] hover:bg-white transition-colors min-h-[48px] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contactSection.callBtn}</span>
                </a>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'contact_cta' })}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm border border-[rgba(245,242,235,0.24)] px-4 py-3 text-sm font-medium text-[#F5F2EB] hover:border-[#FF6A1A] transition-colors min-h-[48px] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contactSection.whatsappBtn}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[rgba(245,242,235,0.08)] text-xs text-[#A9A49A]">
                <span>{t.contactSection.followLabel}:</span>
                <a
                  href={STUDIO_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F2EB] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={STUDIO_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F2EB] transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={STUDIO_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F2EB] transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right column: Validated Quick Enquiry Form */}
          <Reveal
            variant="right"
            delayMs={120}
            className="lg:col-span-7 flex flex-col justify-between rounded-sm border border-[rgba(245,242,235,0.1)] bg-[#0B0B0D] p-6 sm:p-8"
          >
            {submittedMessageUrl ? (
              <div className="flex flex-1 flex-col items-start justify-center py-8 space-y-5">
                <CheckCircle2 className="h-9 w-9 text-[#FF6A1A]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#F5F2EB]">
                  {t.contactSection.submittedTitle}
                </h3>
                <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#D6D1C7]">
                  {t.contactSection.submittedBody}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={submittedMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'enquiry_success' })}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#FF6A1A] px-6 py-3 text-sm font-semibold text-[#0B0B0D] hover:bg-[#FF7E38] transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactSection.continueWhatsAppBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-sm border border-[rgba(245,242,235,0.2)] px-5 py-3 text-sm font-medium text-[#F5F2EB] hover:border-[#F5F2EB] transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    {t.contactSection.sendAnotherBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F5F2EB]">
                    {t.contactSection.formTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A9A49A]">{t.contactSection.formSub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-name" className="block text-xs font-medium text-[#D6D1C7] mb-1.5">
                      {t.contactSection.nameLabel}
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contactSection.namePlaceholder}
                      autoComplete="name"
                      className={`w-full rounded-sm border bg-[#141417] px-3.5 py-3 text-sm text-[#F5F2EB] placeholder:text-[#78746C] min-h-[46px] ${
                        errors.name ? 'border-[#DC2626]' : 'border-[rgba(245,242,235,0.16)] focus:border-[#FF6A1A]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-mobile" className="block text-xs font-medium text-[#D6D1C7] mb-1.5">
                      {t.contactSection.mobileLabel}
                    </label>
                    <input
                      id="enquiry-mobile"
                      type="tel"
                      inputMode="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder={t.contactSection.mobilePlaceholder}
                      autoComplete="tel"
                      className={`w-full rounded-sm border bg-[#141417] px-3.5 py-3 text-sm text-[#F5F2EB] placeholder:text-[#78746C] min-h-[46px] tabular-nums ${
                        errors.mobile ? 'border-[#DC2626]' : 'border-[rgba(245,242,235,0.16)] focus:border-[#FF6A1A]'
                      }`}
                    />
                    {errors.mobile && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-service" className="block text-xs font-medium text-[#D6D1C7] mb-1.5">
                      {t.contactSection.serviceLabel}
                    </label>
                    <select
                      id="enquiry-service"
                      value={preselectedServiceId}
                      onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                      className="w-full rounded-sm border border-[rgba(245,242,235,0.16)] bg-[#141417] px-3.5 py-3 text-sm text-[#F5F2EB] focus:border-[#FF6A1A] min-h-[46px]"
                    >
                      {STUDIO_CONFIG.services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {t.services[s.id].title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enquiry-vehicle" className="block text-xs font-medium text-[#D6D1C7] mb-1.5">
                      {t.contactSection.vehicleLabel}
                    </label>
                    <input
                      id="enquiry-vehicle"
                      type="text"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                      placeholder={t.contactSection.vehiclePlaceholder}
                      className="w-full rounded-sm border border-[rgba(245,242,235,0.16)] bg-[#141417] px-3.5 py-3 text-sm text-[#F5F2EB] placeholder:text-[#78746C] focus:border-[#FF6A1A] min-h-[46px]"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#D6D1C7] mb-2">
                    {t.contactSection.visitModeLabel}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      aria-pressed={visitMode === 'studio'}
                      onClick={() => setVisitMode('studio')}
                      className={`rounded-sm border px-3 py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
                        visitMode === 'studio'
                          ? 'border-[#FF6A1A] bg-[#FF6A1A]/15 text-[#F5F2EB]'
                          : 'border-[rgba(245,242,235,0.14)] text-[#A9A49A] hover:text-[#F5F2EB]'
                      }`}
                    >
                      {t.contactSection.visitModes.studio}
                    </button>
                    <button
                      type="button"
                      aria-pressed={visitMode === 'callback'}
                      onClick={() => setVisitMode('callback')}
                      className={`rounded-sm border px-3 py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
                        visitMode === 'callback'
                          ? 'border-[#FF6A1A] bg-[#FF6A1A]/15 text-[#F5F2EB]'
                          : 'border-[rgba(245,242,235,0.14)] text-[#A9A49A] hover:text-[#F5F2EB]'
                      }`}
                    >
                      {t.contactSection.visitModes.callback}
                    </button>
                    <button
                      type="button"
                      disabled={!doorstepAllowed}
                      aria-pressed={visitMode === 'doorstep'}
                      onClick={() => setVisitMode('doorstep')}
                      className={`rounded-sm border px-3 py-2.5 text-sm font-medium transition-colors min-h-[44px] col-span-2 sm:col-span-1 ${
                        !doorstepAllowed
                          ? 'border-[rgba(245,242,235,0.07)] text-[#78746C] cursor-not-allowed'
                          : visitMode === 'doorstep'
                          ? 'border-[#FF6A1A] bg-[#FF6A1A]/15 text-[#F5F2EB]'
                          : 'border-[rgba(245,242,235,0.14)] text-[#A9A49A] hover:text-[#F5F2EB]'
                      }`}
                    >
                      {t.contactSection.visitModes.doorstep}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[#A9A49A]">{t.contactSection.doorstepHint}</p>
                  {errors.visitMode && (
                    <p className="mt-1.5 text-xs text-[#FCA5A5]">{errors.visitMode}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#FF6A1A] shrink-0"
                    />
                    <span className="text-xs leading-relaxed text-[#A9A49A]">
                      {t.contactSection.consentPrefix}{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="underline text-[#F5F2EB] hover:text-[#FF6A1A]"
                      >
                        {t.contactSection.privacyLink}
                      </button>.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                      <span>{errors.consent}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-sm bg-[#FF6A1A] px-7 py-3.5 text-sm font-semibold text-[#0B0B0D] hover:bg-[#FF7E38] transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    {t.contactSection.submitBtn}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
