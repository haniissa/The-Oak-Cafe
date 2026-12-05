'use client';

import { ArrowRight } from 'lucide-react';
import { DICTIONARY, Language, SPACES, SeatingZoneId } from '@/lib/oak-data';
import { SafeImage } from './SafeImage';

interface SpacesSectionProps {
  lang: Language;
  onReserveZone: (zone: SeatingZoneId) => void;
}

export function SpacesSection({ lang, onReserveZone }: SpacesSectionProps) {
  const t = DICTIONARY[lang];

  return (
    <section
      id="spaces"
      className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-12 flex flex-col gap-6 md:gap-8 scroll-mt-20"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] font-semibold tracking-tight text-base-content">
          {t.spacesTitle}
        </h2>
        <p className="text-sm text-oak-on-surface-variant max-w-prose">
          {t.spacesSub}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
        {SPACES.map((space) => (
          <article
            key={space.id}
            className="card h-full rounded-xl bg-oak-surface-lowest border border-oak-outline-variant overflow-hidden flex flex-col"
          >
            <figure className="aspect-[16/10] w-full bg-base-300 overflow-hidden">
              <SafeImage
                src={space.image}
                alt={space.alt[lang]}
                className={space.imageClassName}
                fallbackLabel={space.title[lang]}
                fallbackVariant={
                  space.id === 'hall'
                    ? 'hall'
                    : space.id === 'lounge'
                      ? 'lounge'
                      : 'terrace'
                }
              />
            </figure>

            <div className="p-4 md:p-5 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-2">
                <header className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-xl md:text-2xl font-semibold text-base-content leading-snug">
                    {space.title[lang]}
                  </h3>
                  <span className="text-xs font-medium text-secondary shrink-0">
                    {space.tag[lang]}
                  </span>
                </header>
                <p className="text-sm leading-5 text-oak-on-surface-variant">
                  {space.description[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onReserveZone(space.id)}
                className="mt-2 self-start inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer py-1"
              >
                <span>{space.cta[lang]}</span>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
