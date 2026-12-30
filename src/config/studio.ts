import heroImg from '../assets/images/hero_studio_tunnel_1798605670879.jpg';
import ppfImg from '../assets/images/service_ppf_film_1798605671899.jpg';
import ceramicImg from '../assets/images/service_ceramic_gloss_1798605672207.jpg';
import grapheneImg from '../assets/images/service_graphene_dark_1798605671408.jpg';

export type ServiceId =
  | 'ppf'
  | 'ceramic'
  | 'graphene'
  | 'denting-painting'
  | 'car-wash'
  | 'interior-detailing';

export type Language = 'en' | 'kn';

export interface StudioReview {
  id: string;
  author: string;
  vehicle: string;
  serviceId: ServiceId;
  text: string;
  dateISO: string;
}

export interface ServiceConfig {
  id: ServiceId;
  code: string;
  index: string;
  doorstepEligible: boolean;
  startingPriceINR: number | null;
  durationLabel: string | null;
  warrantyLabel: string | null;
  durabilityRange: {
    en: string;
    kn: string;
  } | null;
  image?: string;
}

export const STUDIO_CONFIG = {
  brandName: 'Pure Ignition',
  subtitle: 'PPF & Car Detailing Studio',
  address: 'No 743 & 781, M G Koppal, Hebbal 1st Stage (Abhishek Circle), Mysuru 570016',
  phoneDisplay: '+91 70906 06666',
  phoneE164: '+917090606666',
  whatsappNumber: '917090606666',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=No+743+%26+781,+M+G+Koppal,+Hebbal+1st+Stage,+Abhishek+Circle,+Mysuru+570016',
  socials: {
    instagram: 'https://www.instagram.com/pure_ignition/',
    facebook: 'https://www.facebook.com/pureignition/',
    youtube: 'https://www.youtube.com/channel/UCsu2JUc5yHwo00P6MmkLPGw',
  },
  // Editable studio schedule: null until configured by the owner in dashboard phase
  openingHours: null as string | null,
  // Real owner-entered reviews only; UI stays hidden while empty
  reviews: [] as StudioReview[],
  services: [
    {
      id: 'ppf',
      code: 'PPF',
      index: '01',
      doorstepEligible: false,
      startingPriceINR: null,
      durationLabel: null,
      warrantyLabel: null,
      durabilityRange: {
        en: '5 to 10 years',
        kn: '5 ರಿಂದ 10 ವರ್ಷಗಳು',
      },
      image: ppfImg,
    },
    {
      id: 'ceramic',
      code: 'CERAMIC',
      index: '02',
      doorstepEligible: false,
      startingPriceINR: null,
      durationLabel: null,
      warrantyLabel: null,
      durabilityRange: {
        en: '2 to 5 years',
        kn: '2 ರಿಂದ 5 ವರ್ಷಗಳು',
      },
      image: ceramicImg,
    },
    {
      id: 'graphene',
      code: 'GRAPHENE',
      index: '03',
      doorstepEligible: false,
      startingPriceINR: null,
      durationLabel: null,
      warrantyLabel: null,
      durabilityRange: {
        en: '3 to 6 years',
        kn: '3 ರಿಂದ 6 ವರ್ಷಗಳು',
      },
      image: grapheneImg,
    },
    {
      id: 'denting-painting',
      code: 'PAINT',
      index: '04',
      doorstepEligible: false,
      startingPriceINR: null,
      durationLabel: null,
      warrantyLabel: null,
      durabilityRange: null,
    },
    {
      id: 'car-wash',
      code: 'WASH',
      index: '05',
      doorstepEligible: true,
      startingPriceINR: null,
      durationLabel: null,
      warrantyLabel: null,
      durabilityRange: null,
    },
    {
      id: 'interior-detailing',
      code: 'INTERIOR',
      index: '06',
      doorstepEligible: false,
      startingPriceINR: null,
      durationLabel: null,
      warrantyLabel: null,
      durabilityRange: null,
    },
  ] as ServiceConfig[],
} as const;

export const HERO_IMAGE_PATH = heroImg;
