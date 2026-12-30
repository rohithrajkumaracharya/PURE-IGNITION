import heroImg from '../assets/images/hero_studio_tunnel_1798605670879.jpg';
import ppfImg from '../assets/images/service_ppf_film_1798605671899.jpg';
import grapheneImg from '../assets/images/service_graphene_dark_1798605671408.jpg';

export type PpfFinishId = 'gloss' | 'matte' | 'spray-on' | 'selected-panels';

export interface PpfFinishMeta {
  id: PpfFinishId;
  image: string;
  durabilityEn: string;
  durabilityKn: string;
  afterFilter: string;
  beforeFilter: string;
  swirlOpacity: number;
  matteSheenOpacity: number;
  showPanelZones: boolean;
}

export const PPF_FINISHES: readonly PpfFinishMeta[] = [
  {
    id: 'gloss',
    image: ppfImg,
    durabilityEn: '5 to 10 years',
    durabilityKn: '5 ರಿಂದ 10 ವರ್ಷಗಳು',
    afterFilter: 'brightness(1.08) contrast(1.18) saturate(1.16)',
    beforeFilter: 'brightness(0.76) contrast(0.86) saturate(0.55) blur(0.2px)',
    swirlOpacity: 0.42,
    matteSheenOpacity: 0,
    showPanelZones: false,
  },
  {
    id: 'matte',
    image: heroImg,
    durabilityEn: '5 to 10 years',
    durabilityKn: '5 ರಿಂದ 10 ವರ್ಷಗಳು',
    afterFilter: 'brightness(1.02) contrast(0.8) saturate(0.16)',
    beforeFilter: 'brightness(1.06) contrast(1.2) saturate(1.1)',
    swirlOpacity: 0.2,
    matteSheenOpacity: 0.48,
    showPanelZones: false,
  },
  {
    id: 'spray-on',
    image: grapheneImg,
    durabilityEn: '5 to 10 years',
    durabilityKn: '5 ರಿಂದ 10 ವರ್ಷಗಳು',
    afterFilter: 'brightness(1.08) contrast(1.2) saturate(1.12)',
    beforeFilter: 'brightness(0.72) contrast(0.84) saturate(0.5)',
    swirlOpacity: 0.45,
    matteSheenOpacity: 0.08,
    showPanelZones: false,
  },
  {
    id: 'selected-panels',
    image: ppfImg,
    durabilityEn: '5 to 10 years',
    durabilityKn: '5 ರಿಂದ 10 ವರ್ಷಗಳು',
    afterFilter: 'brightness(1.06) contrast(1.16) saturate(1.14)',
    beforeFilter: 'brightness(0.78) contrast(0.88) saturate(0.6)',
    swirlOpacity: 0.38,
    matteSheenOpacity: 0,
    showPanelZones: true,
  },
];

export function clampGatePercent(value: number): number {
  if (Number.isNaN(value)) return 50;
  return Math.max(0, Math.min(100, value));
}

export function pointerClientXToPercent(
  clientX: number,
  rectLeft: number,
  rectWidth: number
): number {
  if (rectWidth <= 0) return 50;
  return clampGatePercent(((clientX - rectLeft) / rectWidth) * 100);
}

export function getPpfFinishById(id: PpfFinishId): PpfFinishMeta {
  return PPF_FINISHES.find((f) => f.id === id) ?? PPF_FINISHES[0];
}
