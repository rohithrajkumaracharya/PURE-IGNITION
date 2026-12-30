import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
  formatHoursLabel,
  formatPriceLabel,
  hasValidationErrors,
  isServiceDoorstepEligible,
  isValidIndianMobile,
  sanitizeIndianMobile,
  shouldRenderReviews,
  validateEnquiry,
} from './studioLogic';
import { STUDIO_CONFIG } from '../config/studio';

test('sanitizeIndianMobile strips country code, leading zero, and spaces', () => {
  assert.equal(sanitizeIndianMobile('+91 70906 06666'), '7090606666');
  assert.equal(sanitizeIndianMobile('07090606666'), '7090606666');
  assert.equal(sanitizeIndianMobile('98765-43210'), '9876543210');
});

test('isValidIndianMobile accepts valid 10-digit Indian numbers only', () => {
  assert.equal(isValidIndianMobile('7090606666'), true);
  assert.equal(isValidIndianMobile('+91 98450 12345'), true);
  assert.equal(isValidIndianMobile('5123456789'), false);
  assert.equal(isValidIndianMobile('98765'), false);
  assert.equal(isValidIndianMobile(''), false);
});

test('validateEnquiry rejects empty name, bad mobile, studio-only doorstep, and missing consent', () => {
  const errors = validateEnquiry({
    name: 'A',
    mobile: '12345',
    serviceId: 'ppf',
    vehicleModel: '',
    visitMode: 'doorstep',
    consent: false,
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.mobile);
  assert.ok(errors.visitMode);
  assert.ok(errors.consent);
});

test('validateEnquiry passes for valid car wash doorstep request with consent', () => {
  const errors = validateEnquiry({
    name: 'Arjun',
    mobile: '9845012345',
    serviceId: 'car-wash',
    vehicleModel: 'Creta',
    visitMode: 'doorstep',
    consent: true,
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('isServiceDoorstepEligible allows only car wash in current studio config', () => {
  assert.equal(isServiceDoorstepEligible('car-wash'), true);
  assert.equal(isServiceDoorstepEligible('ppf'), false);
  assert.equal(isServiceDoorstepEligible('ceramic'), false);
  assert.equal(isServiceDoorstepEligible('graphene'), false);
});

test('buildWhatsAppUrl targets exact Pure Ignition number and names selected service', () => {
  const url = buildWhatsAppUrl({ serviceName: 'Paint Protection Film', lang: 'en' });
  assert.ok(url.startsWith(`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Paint Protection Film'));
  assert.ok(decoded.includes('Mysuru'));
});

test('buildEnquiryWhatsAppMessage formats bilingual handoff cleanly', () => {
  const msg = buildEnquiryWhatsAppMessage(
    {
      name: 'Kiran',
      mobile: '+91 98450 11223',
      serviceId: 'ceramic',
      vehicleModel: 'Virtus',
      visitMode: 'studio',
      consent: true,
    },
    'Ceramic Coating',
    'en'
  );
  assert.ok(msg.includes('Service: Ceramic Coating'));
  assert.ok(msg.includes('Mobile: +91 9845011223'));
  assert.ok(msg.includes('Vehicle: Virtus'));
});

test('config helpers avoid invented prices, hours, and hide empty reviews', () => {
  assert.equal(formatPriceLabel(null, 'en'), 'Confirmed after inspection');
  assert.equal(formatPriceLabel(15000, 'en'), '₹15,000');
  assert.equal(formatHoursLabel(null, 'en'), 'Call studio to confirm');
  assert.equal(shouldRenderReviews(STUDIO_CONFIG.reviews), false);
  assert.equal(
    shouldRenderReviews([
      {
        id: 'r1',
        author: 'Rohan',
        vehicle: 'Sedan',
        serviceId: 'ppf',
        text: 'Clean edges and careful handover.',
        dateISO: '2026-10-01',
      },
    ]),
    true
  );
});
