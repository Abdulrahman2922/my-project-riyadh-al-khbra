import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { LANGUAGES, LangCode, TranslationDict } from '../i18n/translations';

interface HeaderProps {
  t: TranslationDict;
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  onOpenTeam: () => void;
}

export function Header({ t, lang, onChangeLang, onOpenTeam }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#news', label: t.navNews },
    { href: '#landmarks', label: t.navLandmarks },
    { href: '#figures', label: t.navFigures },
    { href: '#neighborhoods', label: t.navNeighborhoods },
    { href: '#history', label: t.navHistory },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#DFDAD0]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold text-[#1A1816] whitespace-nowrap shrink-0 hover:text-[#1B4332] transition-colors"
        >
          {t.siteName}
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label={t.siteName}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5C574F]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#1A1816] hover:underline underline-offset-8 decoration-[#1B4332] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenTeam}
            className="whitespace-nowrap shrink-0 hover:text-[#1A1816] hover:underline underline-offset-8 decoration-[#1B4332] transition-colors cursor-pointer"
          >
            {t.navAbout}
          </button>
        </nav>

        {/* Zone 3: Language Switcher + Admin CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#DFDAD0] bg-[#FFFFFF]">
            <Globe className="w-3.5 h-3.5 text-[#8A6035] shrink-0" aria-hidden="true" />
            <label htmlFor="lang-select" className="sr-only">
              Language
            </label>
            <select
              id="lang-select"
              value={lang}
              aria-label="Language"
              onChange={(e) => onChangeLang(e.target.value as LangCode)}
              className="bg-transparent text-xs font-bold tracking-wider text-[#1A1816] focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code} title={item.fullName}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DFDAD0] text-[#1A1816] hover:bg-[#EFECE5] transition-colors cursor-pointer"
            aria-label={mobileOpen ? t.footerClose : 'Menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile menu"
          className="lg:hidden border-t border-[#DFDAD0] bg-[#FFFFFF] px-6 py-4 space-y-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#1A1816] border-b border-[#EFECE5]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenTeam();
            }}
            className="block w-full text-start py-2.5 text-sm font-medium text-[#1A1816] border-b border-[#EFECE5] cursor-pointer"
          >
            {t.navAbout}
          </button>
          <a
            href="#services"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-sm font-medium text-[#1A1816]"
          >
            {t.servicesKicker}
          </a>
        </nav>
      )}
    </header>
  );
}
