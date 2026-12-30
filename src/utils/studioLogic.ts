import { STUDIO_CONFIG, type Language, type ServiceId, type StudioReview } from '../config/studio';

export interface EnquiryInput {
  name: string;
  mobile: string;
  serviceId: ServiceId;
  vehicleModel: string;
  visitMode: 'studio' | 'doorstep' | 'callback';
  consent: boolean;
}

export interface EnquiryValidationErrors {
  name?: string;
  mobile?: string;
  visitMode?: string;
  consent?: string;
}

export function sanitizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const cleaned = sanitizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function validateEnquiry(
  input: EnquiryInput,
  lang: Language = 'en'
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};
  const trimmedName = input.name.trim();

  if (trimmedName.length < 2) {
    errors.name =
      lang === 'kn' ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.' : 'Please enter your name.';
  }

  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile =
      lang === 'kn'
        ? 'ಮಾನ್ಯವಾದ 10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
        : 'Enter a valid 10-digit mobile number.';
  }

  if (input.visitMode === 'doorstep') {
    const service = STUDIO_CONFIG.services.find((s) => s.id === input.serviceId);
    if (!service || !service.doorstepEligible) {
      errors.visitMode =
        lang === 'kn'
          ? 'ಈ ಸೇವೆಯನ್ನು ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ ಮಾಡಲಾಗುತ್ತದೆ.'
          : 'This service is performed at the studio only.';
    }
  }

  if (!input.consent) {
    errors.consent =
      lang === 'kn'
        ? 'ಮುಂದುವರಿಯಲು ಸಂಪರ್ಕ ಸಮ್ಮತಿಯನ್ನು ದೃಢೀಕರಿಸಿ.'
        : 'Please confirm consent so our studio can contact you.';
  }

  return errors;
}

export function hasValidationErrors(errors: EnquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildWhatsAppUrl(options: {
  serviceName?: string;
  lang?: Language;
  customMessage?: string;
}): string {
  const { serviceName, lang = 'en', customMessage } = options;
  let message = customMessage?.trim();

  if (!message) {
    if (serviceName) {
      message =
        lang === 'kn'
          ? `ನಮಸ್ಕಾರ Pure Ignition, ಮೈಸೂರಿನಲ್ಲಿ "${serviceName}" ಸೇವೆಯ ಬಗ್ಗೆ ವಿವರಗಳನ್ನು ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ.`
          : `Hi Pure Ignition, I would like to ask about ${serviceName} in Mysuru.`;
    } else {
      message =
        lang === 'kn'
          ? 'ನಮಸ್ಕಾರ Pure Ignition, ನನ್ನ ಕಾರಿಗೆ ಡಿಟೇಲಿಂಗ್ ಮತ್ತು ರಕ್ಷಣಾ ಸೇವೆಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಲು ಬಯಸುತ್ತೇನೆ.'
          : 'Hi Pure Ignition, I would like to enquire about detailing and protection services in Mysuru.';
    }
  }

  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryWhatsAppMessage(
  input: EnquiryInput,
  serviceTitle: string,
  lang: Language = 'en'
): string {
  const cleanedMobile = sanitizeIndianMobile(input.mobile);
  const vehicle = input.vehicleModel.trim() || (lang === 'kn' ? 'ತಿಳಿಸಿಲ್ಲ' : 'Not specified');
  const modeMap = {
    en: {
      studio: 'Studio visit (Hebbal 1st Stage)',
      doorstep: 'Doorstep (subject to eligibility)',
      callback: 'Phone callback',
    },
    kn: {
      studio: 'ಸ್ಟುಡಿಯೋ ಭೇಟಿ (ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ)',
      doorstep: 'ಮನೆಬಾಗಿಲ ಸೇವೆ (ಅರ್ಹತೆಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ)',
      callback: 'ಫೋನ್ ಕರೆ',
    },
  };

  if (lang === 'kn') {
    return [
      `ನಮಸ್ಕಾರ Pure Ignition,`,
      `ಸೇವೆ: ${serviceTitle}`,
      `ಹೆಸರು: ${input.name.trim()}`,
      `ಮೊಬೈಲ್: +91 ${cleanedMobile}`,
      `ವಾಹನ: ${vehicle}`,
      `ಆದ್ಯತೆ: ${modeMap.kn[input.visitMode]}`,
    ].join('\n');
  }

  return [
    `Hi Pure Ignition,`,
    `Service: ${serviceTitle}`,
    `Name: ${input.name.trim()}`,
    `Mobile: +91 ${cleanedMobile}`,
    `Vehicle: ${vehicle}`,
    `Preference: ${modeMap.en[input.visitMode]}`,
  ].join('\n');
}

export function formatPriceLabel(priceINR: number | null, lang: Language): string {
  if (priceINR === null) {
    return lang === 'kn' ? 'ಪರಿಶೀಲನೆಯ ನಂತರ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ' : 'Confirmed after inspection';
  }
  return `₹${priceINR.toLocaleString('en-IN')}`;
}

export function formatHoursLabel(hours: string | null, lang: Language): string {
  if (!hours) {
    return lang === 'kn' ? 'ಕರೆ ಮಾಡಿ ದೃಢೀಕರಿಸಿ' : 'Call studio to confirm';
  }
  return hours;
}

export function shouldRenderReviews(reviews: readonly StudioReview[]): boolean {
  return reviews.length > 0;
}

export function isServiceDoorstepEligible(serviceId: ServiceId): boolean {
  return Boolean(STUDIO_CONFIG.services.find((s) => s.id === serviceId)?.doorstepEligible);
}
