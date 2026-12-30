import { useEffect, useRef } from 'react';
import { HERO_IMAGE_PATH, type ServiceId } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import {
  clamp01,
  computeDiagonalLayerPose,
  computeStickyProgress,
  easeInOutCubic,
} from '../utils/scrollChoreography';
import ppfImg from '../assets/images/service_ppf_film_1798605671899.jpg';
import ceramicImg from '../assets/images/service_ceramic_gloss_1798605672207.jpg';
import grapheneImg from '../assets/images/service_graphene_dark_1798605671408.jpg';
import { Reveal } from './Reveal';

interface ProtectionLayersSectionProps {
  t: TranslationBundle;
  onSelectService: (id: ServiceId) => void;
}

const LAYER_MEDIA: ReadonlyArray<{
  image: string;
  serviceId: ServiceId;
}> = [
  { image: ppfImg, serviceId: 'ppf' },
  { image: ceramicImg, serviceId: 'ceramic' },
  { image: HERO_IMAGE_PATH, serviceId: 'ppf' },
  { image: grapheneImg, serviceId: 'graphene' },
  { image: ppfImg, serviceId: 'car-wash' },
];

/**
 * Sticky scroll-scrubbed diagonal split showcase inspired by luxury studio scrollytelling.
 * As the visitor scrolls through the pinned stage, angled showroom curtains part apart,
 * 5 protection layer cards fan outward from center, and bottom story captions crossfade.
 */
export function ProtectionLayersSection({
  t,
  onSelectService,
}: ProtectionLayersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerWordmarkRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const storyRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const applyProgress = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const progress = computeStickyProgress({
        sectionTop: rect.top,
        sectionHeight: section.offsetHeight,
        viewportHeight: window.innerHeight,
        stickyOffset: 64,
      });

      const curtainEase = easeInOutCubic(clamp01(progress / 0.72));

      if (topCurtainRef.current) {
        const y = -curtainEase * 68;
        const rot = -3.2 - curtainEase * 1.4;
        topCurtainRef.current.style.transform = `translate3d(0, ${y}%, 0) rotate(${rot}deg) scale(1.12)`;
        topCurtainRef.current.style.opacity = String(1 - curtainEase * 0.25);
      }

      if (bottomCurtainRef.current) {
        const y = curtainEase * 68;
        const rot = -3.2 - curtainEase * 1.4;
        bottomCurtainRef.current.style.transform = `translate3d(0, ${y}%, 0) rotate(${rot}deg) scale(1.12)`;
        bottomCurtainRef.current.style.opacity = String(1 - curtainEase * 0.25);
      }

      if (centerWordmarkRef.current) {
        const fade = clamp01(1 - (progress - 0.05) / 0.25);
        const scale = 1 - (1 - fade) * 0.14;
        centerWordmarkRef.current.style.opacity = String(fade);
        centerWordmarkRef.current.style.transform = `translate3d(0, ${-(1 - fade) * 28}px, 0) scale(${scale})`;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const pose = computeDiagonalLayerPose(progress, idx);
        card.style.transform = `translate(-50%, -50%) translate3d(${pose.xPercent}%, ${pose.yPercent}%, 0) scale(${pose.scale}) rotate(${pose.rotateDeg}deg)`;
        card.style.opacity = String(pose.opacity);
        card.style.pointerEvents = pose.opacity > 0.35 ? 'auto' : 'none';
      });

      // Crossfade 3 concise bottom story beats as user scrubs through layers
      storyRefs.current.forEach((el, idx) => {
        if (!el) return;
        let vis = 0;
        if (idx === 0) vis = 1 - clamp01((progress - 0.28) / 0.12);
        else if (idx === 1)
          vis =
            clamp01((progress - 0.32) / 0.12) *
            (1 - clamp01((progress - 0.64) / 0.12));
        else vis = clamp01((progress - 0.68) / 0.14);

        el.style.opacity = String(vis);
        el.style.transform = `translate3d(0, ${(1 - vis) * 14}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(applyProgress);
    };

    applyProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="layers"
      ref={sectionRef}
      className="relative bg-[#0E0E11] border-b border-[rgba(245,242,235,0.08)] h-auto md:h-[235vh]"
    >
      {/* Mobile / reduced-motion friendly stacked overview */}
      <div className="md:hidden px-4 py-20 mx-auto max-w-6xl">
        <Reveal variant="up">
          <p className="text-sm font-medium text-[#FF6A1A]">{t.layersSection.kicker}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F2EB]">
            {t.layersSection.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A9A49A]">
            {t.layersSection.subheading}
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4">
          {t.layersSection.cards.map((card, idx) => {
            const media = LAYER_MEDIA[idx] ?? LAYER_MEDIA[0];
            return (
              <Reveal key={card.index} variant="up" delayMs={idx * 65}>
                <button
                  type="button"
                  onClick={() => onSelectService(media.serviceId)}
                  className="pi-service-card sheen-hover group relative flex items-end w-full rounded-sm border border-[rgba(245,242,235,0.12)] aspect-[16/9] text-left"
                >
                  <img
                    src={media.image}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="pi-service-card-img absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/35 to-transparent" />
                  <div className="relative z-10 p-4">
                    <p className="font-mono text-xs text-[#FF6A1A]">{card.index}</p>
                    <p className="font-display text-lg font-semibold text-[#F5F2EB]">
                      {card.title}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Desktop pinned scroll-scrubbed diagonal curtain showcase */}
      <div className="hidden md:flex sticky top-16 h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden">
        {/* Ambient radial obsidian glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(255,106,26,0.11)_0%,rgba(14,14,17,0.92)_58%,#0B0B0D_100%)]"
        />

        {/* Fan-out detailing layer cards */}
        <div className="relative flex-1 w-full">
          {t.layersSection.cards.map((card, idx) => {
            const media = LAYER_MEDIA[idx] ?? LAYER_MEDIA[0];
            const isCenter = idx === 2;
            return (
              <button
                key={card.index}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onSelectService(media.serviceId)}
                style={{
                  left: '50%',
                  top: '48%',
                  transform: 'translate(-50%, -50%) scale(0.56)',
                  opacity: 0,
                }}
                className={`group absolute overflow-hidden rounded-sm border border-[rgba(245,242,235,0.18)] hover:border-[#FF6A1A] bg-[#141417] text-left shadow-2xl will-change-transform transition-colors duration-200 ${
                  isCenter
                    ? 'z-20 w-[230px] lg:w-[270px] aspect-[4/3]'
                    : 'z-10 w-[185px] lg:w-[225px] aspect-[4/3]'
                }`}
              >
                <img
                  src={media.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/95 via-[#0B0B0D]/42 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#FF6A1A]">
                    {card.index}
                  </p>
                  <p className="font-display text-sm lg:text-base font-semibold text-[#F5F2EB] leading-tight mt-0.5">
                    {card.title}
                  </p>
                </div>
              </button>
            );
          })}

          {/* Diagonal parted top & bottom showroom curtains */}
          <div
            ref={topCurtainRef}
            aria-hidden="true"
            style={{ transform: 'translate3d(0, 0%, 0) rotate(-3.2deg) scale(1.12)' }}
            className="pointer-events-none absolute -top-[4%] inset-x-0 h-[53%] overflow-hidden border-b border-[#FF6A1A]/35 shadow-2xl z-20 will-change-transform bg-[#0B0B0D]"
          >
            <img
              src={HERO_IMAGE_PATH}
              alt=""
              referrerPolicy="no-referrer"
              className="h-[195%] w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D] via-[#0B0B0D]/45 to-[#0B0B0D]/80" />
          </div>

          <div
            ref={bottomCurtainRef}
            aria-hidden="true"
            style={{ transform: 'translate3d(0, 0%, 0) rotate(-3.2deg) scale(1.12)' }}
            className="pointer-events-none absolute -bottom-[4%] inset-x-0 h-[53%] overflow-hidden border-t border-[#FF6A1A]/35 shadow-2xl z-20 will-change-transform bg-[#0B0B0D]"
          >
            <img
              src={HERO_IMAGE_PATH}
              alt=""
              referrerPolicy="no-referrer"
              className="absolute bottom-0 h-[195%] w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/45 to-[#0B0B0D]/85" />
          </div>

          {/* Center headline sitting above the parting seam initially */}
          <div
            ref={centerWordmarkRef}
            className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 will-change-transform"
          >
            <p className="text-xs font-mono uppercase tracking-[0.26em] text-[#FF6A1A] bg-[#0B0B0D]/75 border border-[#FF6A1A]/35 px-3 py-1 rounded-sm backdrop-blur-sm">
              {t.layersSection.kicker}
            </p>
            <h2 className="mt-4 font-display text-4xl lg:text-6xl font-bold tracking-tight text-[#F5F2EB] drop-shadow-[0_6px_30px_rgba(0,0,0,0.8)]">
              {t.layersSection.heading}
            </h2>
            <p className="mt-3 max-w-lg text-sm lg:text-base text-[#D6D1C7]">
              {t.layersSection.scrollCue}
            </p>
          </div>
        </div>

        {/* Bottom story beat switcher + hairline scrub progress bar */}
        <div className="relative z-30 mx-auto w-full max-w-6xl px-6 pb-8">
          <div className="relative h-16">
            {t.layersSection.beats.map((beat, idx) => (
              <div
                key={beat.title}
                ref={(el) => {
                  storyRefs.current[idx] = el;
                }}
                style={{ opacity: idx === 0 ? 1 : 0 }}
                className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 will-change-transform"
              >
                <div className="max-w-xl">
                  <p className="font-display text-xl lg:text-2xl font-bold text-[#F5F2EB]">
                    {beat.title}
                  </p>
                  <p className="mt-1 text-xs lg:text-sm text-[#A9A49A]">{beat.body}</p>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF6A1A] shrink-0">
                  {t.layersSection.kicker}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 h-[2px] w-full bg-[rgba(245,242,235,0.12)] overflow-hidden">
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-full w-full origin-left bg-[#FF6A1A] will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
