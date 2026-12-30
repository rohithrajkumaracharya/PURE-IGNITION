import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TranslationBundle } from '../data/translations';
import { trackEvent } from '../utils/analytics';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  t: TranslationBundle;
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(t.faqSection.items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next) trackEvent('faq_open', { id });
      return next;
    });
  };

  return (
    <section id="faq" className="bg-[#0B0B0D] py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <Reveal variant="left" className="lg:col-span-4">
          <p className="text-sm font-medium text-[#FF6A1A]">{t.faqSection.kicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB]">
            {t.faqSection.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A9A49A]">
            {t.faqSection.subheading}
          </p>
        </Reveal>

        <div className="lg:col-span-8 divide-y divide-[rgba(245,242,235,0.1)] border-y border-[rgba(245,242,235,0.1)]">
          {t.faqSection.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <Reveal key={item.id} variant="up" delayMs={idx * 60}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left min-h-[56px] group"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#F5F2EB] group-hover:text-[#FF6A1A] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#A9A49A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#FF6A1A]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#D6D1C7]"
                  >
                    {item.answer}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
