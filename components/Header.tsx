'use client';

import { Languages, ShoppingBag, Trees } from 'lucide-react';
import { DICTIONARY, Language } from '@/lib/oak-data';

interface HeaderProps {
  lang: Language;
  itemCount: number;
  onToggleLang: () => void;
  onOpenCart: () => void;
  onBookTableClick: () => void;
}

export function Header({
  lang,
  itemCount,
  onToggleLang,
  onOpenCart,
  onBookTableClick,
}: HeaderProps) {
  const t = DICTIONARY[lang];

  return (
    <header className="sticky top-0 z-40 bg-base-100/95 backdrop-blur-xs border-b border-oak-outline-variant">
      <div className="navbar max-w-7xl mx-auto px-4 md:px-6 py-2.5 md:py-3.5 min-h-0 flex items-center justify-between gap-4 md:gap-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 md:gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg bg-primary text-primary-content shrink-0">
            <Trees className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-base md:text-xl font-semibold text-base-content leading-tight whitespace-nowrap">
              {t.brandName}
            </span>
            <span className="text-xs font-medium text-oak-on-surface-variant leading-tight whitespace-nowrap">
              <span className="hidden md:inline">{t.brandSub}</span>
              <span className="md:hidden">{t.brandSubMobile}</span>
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          <a
            href="#menu"
            className="text-sm font-semibold text-oak-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap"
          >
            {t.navMenu}
          </a>
          <a
            href="#spaces"
            className="text-sm font-semibold text-oak-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap"
          >
            {t.navSpaces}
          </a>
          <a
            href="#matches"
            className="text-sm font-semibold text-oak-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap"
          >
            {t.navMatches}
          </a>
          <a
            href="#visit"
            className="text-sm font-semibold text-oak-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap"
          >
            {t.navVisit}
          </a>
        </nav>

        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
            className="btn btn-sm md:btn-md h-9 md:h-10 min-h-0 rounded-full bg-base-200 text-base-content border border-oak-outline-variant hover:bg-base-300 px-3 md:px-4 font-semibold text-xs md:text-sm gap-1.5 md:gap-2 whitespace-nowrap shadow-none"
          >
            <Languages className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>{t.langSwitch}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={lang === 'en' ? `Open order bag (${itemCount} items)` : `فتح سلة الطلبات (${itemCount})`}
            className="btn btn-sm md:btn-md h-9 md:h-10 min-h-0 rounded-full md:rounded-lg bg-primary text-primary-content md:bg-base-200 md:text-primary md:border md:border-oak-outline-variant md:hover:bg-base-300 px-3 md:px-4 font-semibold text-xs md:text-sm gap-1.5 md:gap-2 whitespace-nowrap shadow-none"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{t.bagLabel}</span>
            <span
              data-testid="header-cart-count"
              className="badge badge-sm border-0 min-w-5 h-5 px-1.5 rounded-full bg-primary-content/20 text-primary-content md:bg-primary md:text-primary-content font-semibold text-xs tabular-nums"
            >
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onBookTableClick}
            className="hidden sm:inline-flex btn btn-primary btn-md h-10 min-h-0 rounded-lg px-5 font-semibold text-sm whitespace-nowrap hover:bg-oak-primary-container border-0 shadow-none"
          >
            {t.bookCta}
          </button>
        </div>
      </div>
    </header>
  );
}
