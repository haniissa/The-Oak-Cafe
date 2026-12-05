'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  DICTIONARY,
  Language,
  MENU_ITEMS,
  MenuCategory,
  SeatingZoneId,
} from '@/lib/oak-data';
import {
  CartItem,
  addItemToCart,
  calculateCartSummary,
  createLocalOrder,
  createLocalReservation,
  filterMenuItems,
  formatJod,
  removeCartItem,
  updateCartItemQty,
} from '@/lib/oak-logic';
import type { OrderRecord, ReservationRecord } from '@/lib/hono-app';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { MenuSection } from './MenuSection';
import { SpacesSection } from './SpacesSection';
import { MatchBanner } from './MatchBanner';
import { Footer } from './Footer';
import { OrderDrawer } from './OrderDrawer';

const IS_STATIC_DEMO = process.env.NEXT_PUBLIC_STATIC_DEMO === 'true';

export function OakCafeApp() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'book' | 'order'>('book');
  const [selectedZone, setSelectedZone] = useState<SeatingZoneId>('terrace');
  const [selectedSlot, setSelectedSlot] = useState<string>('4-20:30');
  const [selectedArea, setSelectedArea] = useState<string>('abdali');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const [isSubmittingReservation, setIsSubmittingReservation] = useState<boolean>(false);
  const [reservationError, setReservationError] = useState<string | null>(null);
  const [latestReservation, setLatestReservation] = useState<ReservationRecord | null>(null);

  const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const filteredMenu = useMemo(
    () => filterMenuItems(MENU_ITEMS, activeCategory),
    [activeCategory]
  );

  const cartSummary = useMemo(
    () => calculateCartSummary(cart, selectedArea, MENU_ITEMS),
    [cart, selectedArea]
  );

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const scrollToBookingWidget = (zone?: SeatingZoneId) => {
    if (zone) {
      setSelectedZone(zone);
    }
    setActiveTab('book');
    const el = document.getElementById('hero-widget');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleAddToCart = (itemId: string) => {
    setConfirmedOrder(null);
    setOrderError(null);
    setCart((prev) => addItemToCart(prev, itemId));
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) => updateCartItemQty(prev, itemId, delta));
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => removeCartItem(prev, itemId));
  };

  const handleSubmitReservation = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setReservationError(null);
    setIsSubmittingReservation(true);

    const payload = { zoneId: selectedZone, slotId: selectedSlot };

    if (IS_STATIC_DEMO) {
      const localResult = createLocalReservation(payload);
      if (!localResult.ok) {
        setReservationError(localResult.error);
      } else {
        setLatestReservation(localResult.reservation);
      }
      setIsSubmittingReservation(false);
      return;
    }

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const contentType = response.headers.get('content-type') ?? '';
      if (response.status === 404 || !contentType.includes('application/json')) {
        const localResult = createLocalReservation(payload);
        if (localResult.ok) {
          setLatestReservation(localResult.reservation);
        } else {
          setReservationError(localResult.error);
        }
        return;
      }
      const data = await response.json();
      if (!response.ok) {
        setReservationError(data.error ?? 'Could not confirm your reservation.');
      } else {
        setLatestReservation(data.reservation as ReservationRecord);
      }
    } catch {
      const localResult = createLocalReservation(payload);
      if (localResult.ok) {
        setLatestReservation(localResult.reservation);
      } else {
        setReservationError('Network error while confirming reservation.');
      }
    } finally {
      setIsSubmittingReservation(false);
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setOrderError(null);
    setIsPlacingOrder(true);

    const payload = { areaId: selectedArea, items: cart };

    if (IS_STATIC_DEMO) {
      const localResult = createLocalOrder(payload, MENU_ITEMS);
      if (!localResult.ok) {
        setOrderError(localResult.error);
      } else {
        setConfirmedOrder(localResult.order);
        setCart([]);
      }
      setIsPlacingOrder(false);
      return;
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const contentType = response.headers.get('content-type') ?? '';
      if (response.status === 404 || !contentType.includes('application/json')) {
        const localResult = createLocalOrder(payload, MENU_ITEMS);
        if (localResult.ok) {
          setConfirmedOrder(localResult.order);
          setCart([]);
        } else {
          setOrderError(localResult.error);
        }
        return;
      }
      const data = await response.json();
      if (!response.ok) {
        setOrderError(data.error ?? 'Could not place your delivery order.');
      } else {
        setConfirmedOrder(data.order as OrderRecord);
        setCart([]);
      }
    } catch {
      const localResult = createLocalOrder(payload, MENU_ITEMS);
      if (localResult.ok) {
        setConfirmedOrder(localResult.order);
        setCart([]);
      } else {
        setOrderError('Network error while placing your order.');
      }
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const t = DICTIONARY[lang];

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <Header
        lang={lang}
        itemCount={cartSummary.itemCount}
        onToggleLang={handleToggleLang}
        onOpenCart={() => setIsDrawerOpen(true)}
        onBookTableClick={() => scrollToBookingWidget()}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          activeTab={activeTab}
          selectedZone={selectedZone}
          selectedSlot={selectedSlot}
          selectedArea={selectedArea}
          isSubmittingReservation={isSubmittingReservation}
          reservationError={reservationError}
          latestReservation={latestReservation}
          onTabChange={setActiveTab}
          onZoneChange={setSelectedZone}
          onSlotChange={setSelectedSlot}
          onAreaChange={setSelectedArea}
          onSubmitReservation={handleSubmitReservation}
        />

        <MenuSection
          lang={lang}
          items={filteredMenu}
          activeCategory={activeCategory}
          cart={cart}
          onCategoryChange={setActiveCategory}
          onAddToCart={handleAddToCart}
        />

        <SpacesSection
          lang={lang}
          onReserveZone={(zone) => scrollToBookingWidget(zone)}
        />

        <MatchBanner
          lang={lang}
          onBookMatchTable={(zone) => scrollToBookingWidget(zone)}
        />
      </main>

      <Footer lang={lang} />

      {/* Mobile Sticky Bottom Conversion Bar (compact to stay under 15% mobile sticky cap) */}
      <div className="md:hidden sticky bottom-0 inset-x-0 z-30 bg-base-100/95 backdrop-blur-xs border-t border-oak-outline-variant px-4 py-2.5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="flex flex-col text-start focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <span className="text-xs font-medium text-oak-on-surface-variant">
            {t.barTotalLabel}
          </span>
          <span
            data-testid="mobile-bar-total"
            className="text-base font-semibold text-primary tabular-nums"
          >
            {formatJod(cartSummary.total, lang)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => scrollToBookingWidget()}
          className="btn btn-primary btn-sm h-10 min-h-0 rounded-lg px-5 text-sm font-semibold border-0 shadow-none whitespace-nowrap"
        >
          {t.bookCta}
        </button>
      </div>

      <OrderDrawer
        lang={lang}
        isOpen={isDrawerOpen}
        cart={cart}
        summary={cartSummary}
        selectedArea={selectedArea}
        isPlacingOrder={isPlacingOrder}
        orderError={orderError}
        confirmedOrder={confirmedOrder}
        onClose={() => setIsDrawerOpen(false)}
        onAreaChange={setSelectedArea}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onCheckout={handleCheckout}
        onResetConfirmation={() => {
          setConfirmedOrder(null);
          setIsDrawerOpen(false);
        }}
      />
    </div>
  );
}
