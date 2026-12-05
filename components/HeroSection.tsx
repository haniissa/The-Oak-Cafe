'use client';

import { CheckCircle2, Star } from 'lucide-react';
import {
  DELIVERY_AREAS,
  DICTIONARY,
  GUEST_TIME_SLOTS,
  HERO_IMAGES,
  Language,
  SEATING_ZONES,
  SeatingZoneId,
} from '@/lib/oak-data';
import type { ReservationRecord } from '@/lib/hono-app';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  activeTab: 'book' | 'order';
  selectedZone: SeatingZoneId;
  selectedSlot: string;
  selectedArea: string;
  isSubmittingReservation: boolean;
  reservationError: string | null;
  latestReservation: ReservationRecord | null;
  onTabChange: (tab: 'book' | 'order') => void;
  onZoneChange: (zone: SeatingZoneId) => void;
  onSlotChange: (slot: string) => void;
  onAreaChange: (areaId: string) => void;
  onSubmitReservation: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function HeroSection({
  lang,
  activeTab,
  selectedZone,
  selectedSlot,
  selectedArea,
  isSubmittingReservation,
  reservationError,
  latestReservation,
  onTabChange,
  onZoneChange,
  onSlotChange,
  onAreaChange,
  onSubmitReservation,
}: HeroSectionProps) {
  const t = DICTIONARY[lang];

  return (
    <section id="top" className="max-w-7xl mx-auto px-4 md:px-6 pt-6 pb-10 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        {/* Left Copy + Dual-Tab Conversion Widget */}
        <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-base-200 border border-oak-outline-variant px-3.5 py-1.5">
            <Star
              className="w-3.5 h-3.5 text-secondary fill-secondary shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-base-content">
              {t.heroBadge}
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-semibold tracking-[-0.02em] text-base-content text-balance">
            {t.heroTitle}
          </h1>

          <p className="text-sm md:text-base leading-6 text-oak-on-surface-variant max-w-prose text-pretty">
            {t.heroSubtitle}
          </p>

          {/* Dual-Tab Conversion Widget */}
          <div
            id="hero-widget"
            className="rounded-xl bg-oak-surface-lowest border border-oak-outline-variant p-4 md:p-5 flex flex-col gap-4 scroll-mt-24"
          >
            <div
              role="tablist"
              aria-label={lang === 'en' ? 'Booking or Delivery' : 'الحجز أو التوصيل'}
              className="tabs tabs-box grid grid-cols-2 gap-1 p-1 rounded-lg bg-base-300"
            >
              <button
                type="button"
                role="tab"
                id="tab-book"
                aria-selected={activeTab === 'book'}
                aria-controls="panel-book"
                onClick={() => onTabChange('book')}
                className={`tab h-10 rounded-md text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                  activeTab === 'book'
                    ? 'bg-primary text-primary-content'
                    : 'text-oak-on-surface-variant hover:text-base-content'
                }`}
              >
                {t.tabBook}
              </button>
              <button
                type="button"
                role="tab"
                id="tab-order"
                aria-selected={activeTab === 'order'}
                aria-controls="panel-order"
                onClick={() => onTabChange('order')}
                className={`tab h-10 rounded-md text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                  activeTab === 'order'
                    ? 'bg-primary text-primary-content'
                    : 'text-oak-on-surface-variant hover:text-base-content'
                }`}
              >
                {t.tabOrder}
              </button>
            </div>

            {activeTab === 'book' ? (
              <form
                id="panel-book"
                role="tabpanel"
                aria-labelledby="tab-book"
                onSubmit={onSubmitReservation}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              >
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-oak-on-surface-variant">
                    {t.labelZone}
                  </span>
                  <select
                    aria-label={t.labelZone}
                    value={selectedZone}
                    onChange={(e) => onZoneChange(e.target.value as SeatingZoneId)}
                    className="select select-bordered w-full h-11 min-h-0 rounded-lg bg-base-200 border-oak-outline-variant text-base-content text-sm font-normal focus:outline-primary"
                  >
                    {SEATING_ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.label[lang]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-oak-on-surface-variant">
                    {t.labelGuests}
                  </span>
                  <select
                    aria-label={t.labelGuests}
                    value={selectedSlot}
                    onChange={(e) => onSlotChange(e.target.value)}
                    className="select select-bordered w-full h-11 min-h-0 rounded-lg bg-base-200 border-oak-outline-variant text-base-content text-sm font-normal focus:outline-primary"
                  >
                    {GUEST_TIME_SLOTS.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.label[lang]}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="submit"
                  disabled={isSubmittingReservation}
                  className="btn btn-primary w-full h-11 min-h-0 rounded-lg text-sm font-semibold hover:bg-oak-primary-container border-0 shadow-none whitespace-nowrap"
                >
                  {isSubmittingReservation ? t.btnConfirming : t.btnConfirmTable}
                </button>
              </form>
            ) : (
              <div
                id="panel-order"
                role="tabpanel"
                aria-labelledby="tab-order"
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              >
                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-xs font-medium text-oak-on-surface-variant">
                    {t.labelArea}
                  </span>
                  <select
                    aria-label={t.labelArea}
                    value={selectedArea}
                    onChange={(e) => onAreaChange(e.target.value)}
                    className="select select-bordered w-full h-11 min-h-0 rounded-lg bg-base-200 border-oak-outline-variant text-base-content text-sm font-normal focus:outline-primary"
                  >
                    {DELIVERY_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.label[lang]}
                      </option>
                    ))}
                  </select>
                </label>
                <a
                  href="#menu"
                  className="btn btn-primary w-full h-11 min-h-0 rounded-lg text-sm font-semibold hover:bg-oak-primary-container border-0 shadow-none whitespace-nowrap"
                >
                  {t.btnStartOrder}
                </a>
              </div>
            )}

            {reservationError && (
              <div
                role="alert"
                className="alert alert-error rounded-lg py-2.5 px-4 text-sm text-error-content"
              >
                <span>{reservationError}</span>
              </div>
            )}

            {latestReservation && activeTab === 'book' && (
              <div
                role="status"
                data-testid="booking-feedback"
                className="alert rounded-lg bg-base-200 border border-oak-outline-variant py-3 px-4 flex items-start gap-2.5 text-base-content shadow-none"
              >
                <CheckCircle2
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5 text-sm">
                  <span className="font-semibold text-base-content">
                    {t.bookingConfirmedPrefix} · #{latestReservation.id}
                  </span>
                  <span className="text-oak-on-surface-variant">
                    {lang === 'ar'
                      ? `${latestReservation.zoneNameAr} · ${latestReservation.slotLabelAr} — ${t.bookingHoldSuffix}`
                      : `${latestReservation.zoneNameEn} · ${latestReservation.slotLabelEn} — ${t.bookingHoldSuffix}`}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Hero Photo + 2 Highlight Cards */}
        <div className="lg:col-span-6 flex flex-col gap-4 order-1 lg:order-2">
          <div className="rounded-xl md:rounded-2xl overflow-hidden border border-oak-outline-variant bg-base-300 aspect-[16/10] lg:aspect-[4/3]">
            <SafeImage
              src={HERO_IMAGES.main}
              eager
              fallbackVariant="terrace"
              fallbackLabel={
                lang === 'ar' ? 'تراس شجر الزيتون المسائي' : 'Evening Olive Tree Terrace'
              }
              alt={
                lang === 'ar'
                  ? 'تراس شجر الزيتون المسائي في ذا أوك كافيه العبدلي'
                  : 'The Oak Cafe evening outdoor olive tree terrace overlooking Abdali towers'
              }
            />
          </div>

          <div className="hidden sm:grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-base-200 border border-oak-outline-variant p-4 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-base-300">
                <SafeImage
                  src={HERO_IMAGES.valet}
                  eager
                  compact
                  fallbackVariant="valet"
                  alt={lang === 'ar' ? 'مدخل ذا أوك لاونج في العبدلي' : 'The Oak Lounge illuminated exterior'}
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base font-semibold text-base-content truncate">
                  {t.highlight1Title}
                </span>
                <span className="text-sm text-oak-on-surface-variant truncate">
                  {t.highlight1Sub}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-base-200 border border-oak-outline-variant p-4 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-base-300">
                <SafeImage
                  src={HERO_IMAGES.delivery}
                  eager
                  compact
                  fallbackVariant="drinks"
                  alt={lang === 'ar' ? 'قهوة مختصة وقهوة تركية' : 'Specialty coffee and Turkish roast'}
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base font-semibold text-base-content truncate">
                  {t.highlight2Title}
                </span>
                <span className="text-sm text-oak-on-surface-variant truncate">
                  {t.highlight2Sub}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
