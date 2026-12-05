'use client';

import { DICTIONARY, Language } from '@/lib/oak-data';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = DICTIONARY[lang];

  return (
    <footer
      id="visit"
      className="bg-base-300 border-t border-oak-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-headline text-2xl font-semibold text-base-content">
            {t.brandFull}
          </span>
          <p className="text-sm text-oak-on-surface-variant">{t.footerAddr}</p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-base font-semibold text-base-content">
            {t.footerHoursTitle}
          </span>
          <p className="text-sm text-oak-on-surface-variant">{t.footerHours}</p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-base font-semibold text-base-content">
            {t.footerContactTitle}
          </span>
          <p className="text-sm text-oak-on-surface-variant tabular-nums" dir="ltr">
            +962 6 560 0000 · @theoakcafe.jo
          </p>
        </div>
      </div>
    </footer>
  );
}
