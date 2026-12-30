import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG, type Language } from '../config/studio';
import type { TranslationBundle } from '../data/translations';

interface HeaderProps {
  t: TranslationBundle;
  lang: Language;
  onToggleLanguage: (next: Language) => void;
  onBookClick: () => void;
}

export function Header({ t, lang, onToggleLanguage, onBookClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const ids = ['services', 'compare', 'process', 'faq', 'contact'];
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const triggerY = window.innerHeight * 0.35;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: t.nav.services },
    { href: '#compare', label: t.nav.compare },
    { href: '#process', label: t.nav.process },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b ${
        scrolled || menuOpen
          ? 'bg-[#0B0B0D]/95 backdrop-blur-md border-[rgba(245,242,235,0.12)]'
          : 'bg-[#0B0B0D]/60 backdrop-blur-sm border-transparent'
      }`}
    >
      {/* Strict 3-zone Top Bar Contract */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#F5F2EB] whitespace-nowrap shrink-0"
        >
          {STUDIO_CONFIG.brandName}
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A9A49A]"
        >
          {navLinks.map((link) => {
            const active = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-[#F5F2EB]' : 'hover:text-[#F5F2EB]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6A1A] origin-left transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#FF6A1A] px-4 py-2 text-sm font-semibold text-[#0B0B0D] hover:bg-[#FF7E38] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden items-center justify-center rounded-sm border border-[rgba(245,242,235,0.18)] p-2 text-[#F5F2EB] min-h-[44px] min-w-[44px]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[rgba(245,242,235,0.1)] bg-[#0B0B0D] px-4 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-[#F5F2EB] border-b border-[rgba(245,242,235,0.06)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="inline-flex rounded-sm border border-[rgba(245,242,235,0.16)] p-1">
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-3 py-1.5 text-sm font-medium rounded-sm min-h-[40px] ${
                  lang === 'en' ? 'bg-[#F5F2EB] text-[#0B0B0D]' : 'text-[#A9A49A]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('kn')}
                className={`px-3 py-1.5 text-sm font-medium rounded-sm min-h-[40px] ${
                  lang === 'kn' ? 'bg-[#F5F2EB] text-[#0B0B0D]' : 'text-[#A9A49A]'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="flex-1 rounded-sm bg-[#FF6A1A] px-4 py-2.5 text-sm font-semibold text-[#0B0B0D] min-h-[44px] whitespace-nowrap"
            >
              {t.nav.cta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
