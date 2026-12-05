import {
  DELIVERY_AREAS,
  GUEST_TIME_SLOTS,
  Language,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  SEATING_ZONES,
  SeatingZoneId,
} from './oak-data';

export interface CartItem {
  id: string;
  qty: number;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface ReservationInput {
  zoneId: string;
  slotId: string;
}

export interface OrderInput {
  areaId: string;
  items: CartItem[];
}

export function formatJod(amount: number, lang: Language): string {
  const fixed = Number.isFinite(amount) ? amount.toFixed(2) : '0.00';
  return lang === 'ar' ? `${fixed} د.أ` : `${fixed} JOD`;
}

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategory
): MenuItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function addItemToCart(cart: CartItem[], itemId: string): CartItem[] {
  const existing = cart.find((entry) => entry.id === itemId);
  if (existing) {
    return cart.map((entry) =>
      entry.id === itemId ? { ...entry, qty: entry.qty + 1 } : entry
    );
  }
  return [...cart, { id: itemId, qty: 1 }];
}

export function updateCartItemQty(
  cart: CartItem[],
  itemId: string,
  delta: number
): CartItem[] {
  return cart
    .map((entry) =>
      entry.id === itemId ? { ...entry, qty: entry.qty + delta } : entry
    )
    .filter((entry) => entry.qty > 0);
}

export function removeCartItem(cart: CartItem[], itemId: string): CartItem[] {
  return cart.filter((entry) => entry.id !== itemId);
}

export function calculateCartSummary(
  cart: CartItem[],
  areaId: string,
  catalog: MenuItem[] = MENU_ITEMS
): CartSummary {
  const priceMap = new Map(catalog.map((item) => [item.id, item.price]));
  let itemCount = 0;
  let subtotal = 0;

  for (const entry of cart) {
    const unitPrice = priceMap.get(entry.id);
    if (unitPrice !== undefined && entry.qty > 0) {
      itemCount += entry.qty;
      subtotal += unitPrice * entry.qty;
    }
  }

  subtotal = Math.round(subtotal * 100) / 100;
  const area = DELIVERY_AREAS.find((a) => a.id === areaId);
  const deliveryFee = itemCount > 0 ? (area?.fee ?? 1.5) : 0;
  const total = Math.round((subtotal + deliveryFee) * 100) / 100;

  return { itemCount, subtotal, deliveryFee, total };
}

export function validateReservationInput(
  input: ReservationInput
): { valid: true; zoneId: SeatingZoneId; slotId: string } | { valid: false; error: string } {
  const zone = SEATING_ZONES.find((z) => z.id === input.zoneId);
  if (!zone) {
    return { valid: false, error: 'Please select a valid seating zone.' };
  }

  const slot = GUEST_TIME_SLOTS.find((s) => s.id === input.slotId);
  if (!slot) {
    return { valid: false, error: 'Please select a valid guest count and time slot.' };
  }

  return { valid: true, zoneId: zone.id, slotId: slot.id };
}

export function validateOrderInput(
  input: OrderInput,
  catalog: MenuItem[] = MENU_ITEMS
): { valid: true; normalizedItems: CartItem[] } | { valid: false; error: string } {
  const area = DELIVERY_AREAS.find((a) => a.id === input.areaId);
  if (!area) {
    return { valid: false, error: 'Please choose a supported Amman delivery area.' };
  }

  if (!Array.isArray(input.items) || input.items.length === 0) {
    return { valid: false, error: 'Your order bag is empty.' };
  }

  const validIds = new Set(catalog.map((m) => m.id));
  const normalizedItems: CartItem[] = [];

  for (const item of input.items) {
    if (!item || typeof item.id !== 'string' || !validIds.has(item.id)) {
      return { valid: false, error: `Unknown menu item: ${String(item?.id ?? '')}` };
    }
    if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 50) {
      return { valid: false, error: 'Item quantity must be an integer between 1 and 50.' };
    }
    normalizedItems.push({ id: item.id, qty: item.qty });
  }

  return { valid: true, normalizedItems };
}

export function createLocalReservation(input: ReservationInput) {
  const validation = validateReservationInput(input);
  if (!validation.valid) {
    return { ok: false as const, error: validation.error };
  }

  const zone = SEATING_ZONES.find((z) => z.id === validation.zoneId)!;
  const slot = GUEST_TIME_SLOTS.find((s) => s.id === validation.slotId)!;
  const suffix = Math.floor(400 + (Date.now() % 500));

  return {
    ok: true as const,
    reservation: {
      id: `OAK-T${suffix}`,
      zoneId: zone.id,
      zoneNameEn: zone.label.en,
      zoneNameAr: zone.label.ar,
      slotId: slot.id,
      slotLabelEn: slot.label.en,
      slotLabelAr: slot.label.ar,
      createdAt: new Date().toISOString(),
    },
  };
}

export function createLocalOrder(
  input: OrderInput,
  catalog: MenuItem[] = MENU_ITEMS
) {
  const validation = validateOrderInput(input, catalog);
  if (!validation.valid) {
    return { ok: false as const, error: validation.error };
  }

  const area = DELIVERY_AREAS.find((a) => a.id === input.areaId)!;
  const summary = calculateCartSummary(validation.normalizedItems, area.id, catalog);
  const priceMap = new Map(catalog.map((item) => [item.id, item.price]));
  const suffix = Math.floor(1000 + (Date.now() % 8900));

  return {
    ok: true as const,
    order: {
      id: `OAK-${suffix}`,
      areaId: area.id,
      areaLabelEn: area.label.en,
      areaLabelAr: area.label.ar,
      etaMinutes: area.etaMinutes,
      items: validation.normalizedItems.map((entry) => ({
        id: entry.id,
        qty: entry.qty,
        unitPrice: priceMap.get(entry.id) ?? 0,
      })),
      subtotal: summary.subtotal,
      deliveryFee: summary.deliveryFee,
      total: summary.total,
      createdAt: new Date().toISOString(),
    },
  };
}
