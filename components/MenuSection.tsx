'use client';

import { Plus } from 'lucide-react';
import { DICTIONARY, Language, MenuCategory, MenuItem } from '@/lib/oak-data';
import { CartItem, formatJod } from '@/lib/oak-logic';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  lang: Language;
  items: MenuItem[];
  activeCategory: MenuCategory;
  cart: CartItem[];
  onCategoryChange: (cat: MenuCategory) => void;
  onAddToCart: (itemId: string) => void;
}

const FILTER_KEYS: { id: MenuCategory; labelKey: keyof typeof DICTIONARY.en }[] = [
  { id: 'all', labelKey: 'catAll' },
  { id: 'breakfast', labelKey: 'catBreakfast' },
  { id: 'mains', labelKey: 'catMains' },
  { id: 'drinks', labelKey: 'catDrinks' },
];

export function MenuSection({
  lang,
  items,
  activeCategory,
  cart,
  onCategoryChange,
  onAddToCart,
}: MenuSectionProps) {
  const t = DICTIONARY[lang];
  const qtyById = new Map(cart.map((c) => [c.id, c.qty]));

  return (
    <section
      id="menu"
      className="bg-base-200 border-y border-oak-outline-variant py-10 md:py-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] font-semibold tracking-tight text-base-content">
              {t.menuTitle}
            </h2>
            <p className="text-sm text-oak-on-surface-variant max-w-prose">
              {t.menuSub}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 md:flex-wrap"
            role="group"
            aria-label={lang === 'en' ? 'Menu categories' : 'تصنيفات القائمة'}
          >
            {FILTER_KEYS.map((filter) => {
              const active = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(filter.id)}
                  className={`btn btn-sm md:btn-md h-9 md:h-10 min-h-0 rounded-full px-4 text-sm font-semibold whitespace-nowrap shrink-0 shadow-none transition-colors duration-150 ${
                    active
                      ? 'btn-primary border-primary'
                      : 'bg-oak-surface-lowest text-base-content border border-oak-outline-variant hover:bg-base-300'
                  }`}
                >
                  {t[filter.labelKey]}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="menu-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch"
        >
          {items.map((item) => {
            const inCartQty = qtyById.get(item.id) ?? 0;
            return (
              <article
                key={item.id}
                data-category={item.category}
                className="card h-full rounded-xl bg-oak-surface-lowest border border-oak-outline-variant overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <figure className="aspect-[16/10] md:aspect-[4/3] w-full bg-base-300 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.alt[lang]}
                    className={item.imageClassName}
                    fallbackLabel={item.title[lang]}
                    fallbackVariant={item.category}
                  />
                </figure>

                <div className="p-4 md:p-5 flex flex-col gap-2 flex-1">
                  <header className="flex items-start justify-between gap-3">
                    <h3 className="text-base md:text-xl font-semibold text-base-content leading-snug">
                      {item.title[lang]}
                    </h3>
                    <span className="text-sm font-semibold text-primary tabular-nums shrink-0 pt-0.5">
                      {formatJod(item.price, lang)}
                    </span>
                  </header>
                  <p className="text-sm leading-5 text-oak-on-surface-variant">
                    {item.description[lang]}
                  </p>
                </div>

                <footer className="px-4 pb-4 md:px-5 md:pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onAddToCart(item.id)}
                    aria-label={`${t.btnAddOrder}: ${item.title[lang]}`}
                    className="btn btn-primary w-full h-11 min-h-0 rounded-lg text-sm font-semibold hover:bg-oak-primary-container border-0 shadow-none gap-2 whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.btnAddOrder}
                      {inCartQty > 0 ? ` (${inCartQty})` : ''}
                    </span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
