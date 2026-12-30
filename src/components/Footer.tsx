import { STUDIO_CONFIG, type Language } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import { Reveal } from './Reveal';

interface FooterProps {
  t: TranslationBundle;
  lang: Language;
  onToggleLanguage: (next: Language) => void;
  onOpenPrivacy: () => void;
  onReplayIntro: () => void;
}

export function Footer({ t, lang, onToggleLanguage, onOpenPrivacy, onReplayIntro }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0D] border-t border-[rgba(245,242,235,0.1)] pb-24 sm:pb-12 pt-12">
      <Reveal variant="up" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[rgba(245,242,235,0.08)]">
          <div className="md:col-span-5 space-y-2.5">
            <p className="font-display text-lg font-bold tracking-tight text-[#F5F2EB]">
              {STUDIO_CONFIG.brandName}
            </p>
            <p className="text-sm text-[#A9A49A]">{t.footer.tagline}</p>
            <p className="text-xs leading-relaxed text-[#A9A49A] max-w-sm">
              {STUDIO_CONFIG.address}
            </p>
            <a
              href={`tel:${STUDIO_CONFIG.phoneE164}`}
              className="inline-block font-mono text-xs text-[#F5F2EB] hover:text-[#FF6A1A] tabular-nums"
            >
              {STUDIO_CONFIG.phoneDisplay}
            </a>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#A9A49A] content-start">
            <a href="#services" className="hover:text-[#F5F2EB] transition-colors">
              {t.nav.services}
            </a>
            <a href="#process" className="hover:text-[#F5F2EB] transition-colors">
              {t.nav.process}
            </a>
            <a href="#faq" className="hover:text-[#F5F2EB] transition-colors">
              {t.nav.faq}
            </a>
            <a href="#contact" className="hover:text-[#F5F2EB] transition-colors">
              {t.nav.contact}
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#F5F2EB] transition-colors text-left"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={onReplayIntro}
              className="hover:text-[#FF6A1A] transition-colors text-left"
            >
              {t.footer.replayIntro}
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-3">
            <div className="inline-flex rounded-sm border border-[rgba(245,242,235,0.16)] p-1">
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-3 py-1 text-xs font-medium rounded-sm min-h-[32px] ${
                  lang === 'en' ? 'bg-[#F5F2EB] text-[#0B0B0D]' : 'text-[#A9A49A]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('kn')}
                className={`px-3 py-1 text-xs font-medium rounded-sm min-h-[32px] ${
                  lang === 'kn' ? 'bg-[#F5F2EB] text-[#0B0B0D]' : 'text-[#A9A49A]'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#A9A49A]">
              <a
                href={STUDIO_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F2EB]"
              >
                Instagram
              </a>
              <a
                href={STUDIO_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F2EB]"
              >
                Facebook
              </a>
              <a
                href={STUDIO_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F2EB]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <p className="pt-6 text-xs text-[#78746C]">{t.footer.rights}</p>
      </Reveal>
    </footer>
  );
}
