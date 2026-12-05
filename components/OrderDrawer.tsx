'use client';

import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  DELIVERY_AREAS,
  DICTIONARY,
  Language,
  MENU_ITEMS,
} from '@/lib/oak-data';
import { CartItem, CartSummary, formatJod } from '@/lib/oak-logic';
import type { OrderRecord } from '@/lib/hono-app';
import { SafeImage } from './SafeImage';

interface OrderDrawerProps {
  lang: Language;
  isOpen: boolean;
  cart: CartItem[];
  summary: CartSummary;
  selectedArea: string;
  isPlacingOrder: boolean;
  orderError: string | null;
  confirmedOrder: OrderRecord | null;
  onClose: () => void;
  onAreaChange: (areaId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  onResetConfirmation: () => void;
}

export function OrderDrawer({
  lang,
  isOpen,
  cart,
  summary,
  selectedArea,
  isPlacingOrder,
  orderError,
  confirmedOrder,
  onClose,
  onAreaChange,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onResetConfirmation,
}: OrderDrawerProps) {
  if (!isOpen) return null;

  const t = DICTIONARY[lang];
  const itemMap = new Map(MENU_ITEMS.map((item) => [item.id, item]));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.drawerTitle}
      className="fixed inset-0 z-50 flex justify-end bg-oak-on-surface/40 backdrop-blur-[1px]"
    >
      <div
        className="flex-1"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="w-full max-w-md bg-base-100 h-full p-5 md:p-6 flex flex-col justify-between border-s border-oak-outline-variant overflow-y-auto">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-oak-outline-variant pb-4">
            <h2 className="font-headline text-2xl font-semibold text-base-content">
              {t.drawerTitle}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close order bag' : 'إغلاق سلة الطلبات'}
              className="btn btn-circle btn-sm h-9 w-9 bg-base-200 border border-oak-outline-variant text-base-content hover:bg-base-300 shadow-none"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {confirmedOrder ? (
            <div
              data-testid="order-confirmation"
              className="rounded-xl bg-base-200 border border-oak-outline-variant p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2.5 text-primary">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <h3 className="font-headline text-xl font-semibold text-base-content">
                  {t.drawerConfirmedTitle}
                </h3>
              </div>
              <p className="text-sm font-semibold text-primary tabular-nums">
                {t.drawerConfirmedPrefix} #{confirmedOrder.id}
              </p>
              <p className="text-sm text-oak-on-surface-variant">
                {t.drawerConfirmedSub}{' '}
                <strong className="text-base-content">
                  {confirmedOrder.etaMinutes}
                </strong>
              </p>
              <div className="border-t border-oak-outline-variant pt-3 flex items-center justify-between text-sm">
                <span className="text-oak-on-surface-variant">
                  {lang === 'ar'
                    ? confirmedOrder.areaLabelAr
                    : confirmedOrder.areaLabelEn}
                </span>
                <span className="font-semibold text-primary tabular-nums">
                  {formatJod(confirmedOrder.total, lang)}
                </span>
              </div>
              <button
                type="button"
                onClick={onResetConfirmation}
                className="btn btn-primary w-full h-11 min-h-0 rounded-lg text-sm font-semibold mt-2 border-0 shadow-none"
              >
                {t.drawerNewOrder}
              </button>
            </div>
          ) : cart.length === 0 ? (
            <p className="text-sm text-oak-on-surface-variant py-4">
              {t.drawerEmpty}
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-oak-on-surface-variant">
                  {summary.itemCount}{' '}
                  {lang === 'ar' ? 'أصناف' : summary.itemCount === 1 ? 'item' : 'items'}
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-semibold text-oak-on-surface-variant hover:text-error transition-colors cursor-pointer"
                >
                  {t.drawerClear}
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {cart.map((entry) => {
                  const dish = itemMap.get(entry.id);
                  if (!dish) return null;
                  return (
                    <div
                      key={entry.id}
                      className="rounded-lg bg-base-200 border border-oak-outline-variant p-3 flex items-center gap-3"
                    >
                      <div className="w-14 h-14 rounded-md overflow-hidden bg-base-300 shrink-0">
                        <SafeImage
                          src={dish.image}
                          alt={dish.alt[lang]}
                          compact
                          fallbackVariant={dish.category}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-base-content truncate">
                          {dish.title[lang]}
                        </p>
                        <p className="text-xs text-oak-on-surface-variant tabular-nums">
                          {formatJod(dish.price, lang)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.id, -1)}
                            aria-label={`Decrease quantity of ${dish.title[lang]}`}
                            className="btn btn-xs h-7 w-7 p-0 rounded bg-oak-surface-lowest border border-oak-outline-variant text-base-content hover:bg-base-300 shadow-none"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="text-xs font-semibold tabular-nums min-w-5 text-center">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.id, 1)}
                            aria-label={`Increase quantity of ${dish.title[lang]}`}
                            className="btn btn-xs h-7 w-7 p-0 rounded bg-oak-surface-lowest border border-oak-outline-variant text-base-content hover:bg-base-300 shadow-none"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.id)}
                            aria-label={`Remove ${dish.title[lang]}`}
                            className="ms-auto text-oak-on-surface-variant hover:text-error p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-primary tabular-nums shrink-0 self-start">
                        {formatJod(entry.qty * dish.price, lang)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <label className="flex flex-col gap-1.5 pt-2">
                <span className="text-xs font-medium text-oak-on-surface-variant">
                  {t.drawerDeliveryLabel}
                </span>
                <select
                  aria-label={t.drawerDeliveryLabel}
                  value={selectedArea}
                  onChange={(e) => onAreaChange(e.target.value)}
                  className="select select-bordered w-full h-10 min-h-0 rounded-lg bg-base-200 border-oak-outline-variant text-base-content text-sm"
                >
                  {DELIVERY_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.label[lang]}
                    </option>
                  ))}
                </select>
              </label>

              {orderError && (
                <div
                  role="alert"
                  className="alert alert-error rounded-lg py-2.5 px-3 text-xs text-error-content"
                >
                  <span>{orderError}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {!confirmedOrder && (
          <div className="border-t border-oak-outline-variant pt-4 mt-6 flex flex-col gap-3">
            {cart.length > 0 && (
              <div className="flex flex-col gap-1.5 text-sm">
                <div className="flex items-center justify-between text-oak-on-surface-variant">
                  <span>{t.drawerSubtotal}</span>
                  <span className="tabular-nums">
                    {formatJod(summary.subtotal, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-oak-on-surface-variant">
                  <span>{t.drawerDeliveryFee}</span>
                  <span className="tabular-nums">
                    {formatJod(summary.deliveryFee, lang)}
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <span className="text-base font-semibold text-base-content">
                {t.drawerTotal}
              </span>
              <span
                data-testid="drawer-total"
                className="text-xl font-semibold text-primary tabular-nums"
              >
                {formatJod(summary.total, lang)}
              </span>
            </div>

            <button
              type="button"
              disabled={cart.length === 0 || isPlacingOrder}
              onClick={onCheckout}
              className="btn btn-primary w-full h-12 min-h-0 rounded-lg text-sm font-semibold hover:bg-oak-primary-container border-0 shadow-none disabled:opacity-50"
            >
              {isPlacingOrder ? t.drawerPlacing : t.drawerCheckout}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
