import { Hono } from 'hono';
import {
  DELIVERY_AREAS,
  GUEST_TIME_SLOTS,
  MENU_ITEMS,
  MenuCategory,
  SEATING_ZONES,
  SPACES,
} from './oak-data';
import {
  calculateCartSummary,
  filterMenuItems,
  validateOrderInput,
  validateReservationInput,
} from './oak-logic';

export interface ReservationRecord {
  id: string;
  zoneId: string;
  zoneNameEn: string;
  zoneNameAr: string;
  slotId: string;
  slotLabelEn: string;
  slotLabelAr: string;
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  areaId: string;
  areaLabelEn: string;
  areaLabelAr: string;
  etaMinutes: string;
  items: { id: string; qty: number; unitPrice: number }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}

const reservationsStore: ReservationRecord[] = [];
const ordersStore: OrderRecord[] = [];
let reservationSeq = 410;
let orderSeq = 1080;

export function createOakHonoApp() {
  const app = new Hono().basePath('/api');

  app.get('/health', (c) => {
    return c.json({
      status: 'ok',
      service: 'the-oak-cafe-api',
      framework: 'hono',
    });
  });

  app.get('/menu', (c) => {
    const rawCategory = (c.req.query('category') ?? 'all') as MenuCategory;
    const allowed: MenuCategory[] = ['all', 'breakfast', 'mains', 'drinks'];
    const category: MenuCategory = allowed.includes(rawCategory) ? rawCategory : 'all';

    return c.json({
      category,
      items: filterMenuItems(MENU_ITEMS, category),
    });
  });

  app.get('/spaces', (c) => {
    return c.json({
      spaces: SPACES,
      zones: SEATING_ZONES,
      deliveryAreas: DELIVERY_AREAS,
    });
  });

  app.get('/reservations', (c) => {
    return c.json({ reservations: reservationsStore });
  });

  app.post('/reservations', async (c) => {
    let body: { zoneId?: string; slotId?: string };
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Invalid JSON request body.' }, 400);
    }

    const validation = validateReservationInput({
      zoneId: body.zoneId ?? '',
      slotId: body.slotId ?? '',
    });

    if (!validation.valid) {
      return c.json({ error: validation.error }, 400);
    }

    const zone = SEATING_ZONES.find((z) => z.id === validation.zoneId)!;
    const slot = GUEST_TIME_SLOTS.find((s) => s.id === validation.slotId)!;

    reservationSeq += 1;
    const record: ReservationRecord = {
      id: `OAK-T${reservationSeq}`,
      zoneId: zone.id,
      zoneNameEn: zone.label.en,
      zoneNameAr: zone.label.ar,
      slotId: slot.id,
      slotLabelEn: slot.label.en,
      slotLabelAr: slot.label.ar,
      createdAt: new Date().toISOString(),
    };

    reservationsStore.unshift(record);
    return c.json({ reservation: record }, 201);
  });

  app.get('/orders', (c) => {
    return c.json({ orders: ordersStore });
  });

  app.post('/orders', async (c) => {
    let body: { areaId?: string; items?: { id: string; qty: number }[] };
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Invalid JSON request body.' }, 400);
    }

    const validation = validateOrderInput({
      areaId: body.areaId ?? '',
      items: body.items ?? [],
    });

    if (!validation.valid) {
      return c.json({ error: validation.error }, 400);
    }

    const area = DELIVERY_AREAS.find((a) => a.id === body.areaId)!;
    const summary = calculateCartSummary(validation.normalizedItems, area.id);
    const priceMap = new Map(MENU_ITEMS.map((item) => [item.id, item.price]));

    orderSeq += 1;
    const order: OrderRecord = {
      id: `OAK-${orderSeq}`,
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
    };

    ordersStore.unshift(order);
    return c.json({ order }, 201);
  });

  return app;
}

export const oakHonoApp = createOakHonoApp();
