'use client';

import { DICTIONARY, HERO_IMAGES, Language, SeatingZoneId } from '@/lib/oak-data';
import { SafeImage } from './SafeImage';

interface MatchBannerProps {
  lang: Language;
  onBookMatchTable: (zone: SeatingZoneId) => void;
}

export function MatchBanner({ lang, onBookMatchTable }: MatchBannerProps) {
  const t = DICTIONARY[lang];

  return (
    <section id="matches" className="max-w-7xl mx-auto px-4 md:px-6 pb-10 md:pb-12 scroll-mt-20">
      <div className="rounded-xl md:rounded-2xl bg-primary text-primary-content overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 md:p-8 lg:p-10 flex flex-col justify-center gap-4 order-2 lg:order-1">
          <span className="inline-flex items-center self-start rounded-full bg-oak-primary-container text-oak-on-primary-container px-3 py-1 text-xs font-medium">
            {t.matchTag}
          </span>

          <h2 className="font-headline text-2xl md:text-[36px] md:leading-[44px] font-semibold text-primary-content text-balance">
            {t.matchTitle}
          </h2>

          <p className="text-sm md:text-base leading-6 text-oak-on-primary-container max-w-prose">
            {t.matchDesc}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onBookMatchTable('pergola')}
              className="btn h-11 min-h-0 rounded-lg bg-accent text-accent-content hover:opacity-90 border-0 shadow-none px-6 text-sm font-semibold whitespace-nowrap w-full sm:w-auto"
            >
              {t.matchCta}
            </button>
            <span className="text-sm font-semibold text-oak-on-primary-container tabular-nums">
              {t.matchPrice}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[200px] lg:min-h-[320px] bg-oak-primary-container overflow-hidden order-1 lg:order-2">
          <SafeImage
            src={HERO_IMAGES.matchBanner}
            fallbackVariant="match"
            fallbackLabel={t.matchTag}
            alt={
              lang === 'ar'
                ? 'التراس الزجاجي مع شاشة عرض المباريات المباشرة'
                : 'Glass pergola patio with live football match screen'
            }
          />
        </div>
      </div>
    </section>
  );
}
