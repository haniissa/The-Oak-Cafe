import test from 'node:test';
import assert from 'node:assert/strict';
import { createOakHonoApp } from './hono-app';

test('Hono GET /api/health and GET /api/menu return expected catalog payloads', async () => {
  const app = createOakHonoApp();

  const healthRes = await app.request('/api/health');
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.framework, 'hono');

  const menuRes = await app.request('/api/menu?category=mains');
  assert.equal(menuRes.status, 200);
  const menuJson = await menuRes.json();
  assert.equal(menuJson.category, 'mains');
  assert.equal(menuJson.items.length, 3);
});

test('Hono POST /api/reservations validates input and persists reservations', async () => {
  const app = createOakHonoApp();

  const badRes = await app.request('/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ zoneId: 'invalid', slotId: '4-20:30' }),
  });
  assert.equal(badRes.status, 400);

  const okRes = await app.request('/api/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ zoneId: 'pergola', slotId: '4-20:30' }),
  });
  assert.equal(okRes.status, 201);
  const okJson = await okRes.json();
  assert.equal(okJson.reservation.zoneId, 'pergola');
  assert.match(okJson.reservation.id, /^OAK-T\d+$/);
});

test('Hono POST /api/orders calculates totals server-side and rejects empty carts', async () => {
  const app = createOakHonoApp();

  const badOrder = await app.request('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ areaId: 'abdali', items: [] }),
  });
  assert.equal(badOrder.status, 400);

  const goodOrder = await app.request('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      areaId: 'abdali',
      items: [
        { id: 'breakfast', qty: 1 },
        { id: 'tea', qty: 1 },
      ],
    }),
  });
  assert.equal(goodOrder.status, 201);
  const orderJson = await goodOrder.json();
  assert.equal(orderJson.order.subtotal, 22.5);
  assert.equal(orderJson.order.deliveryFee, 1.5);
  assert.equal(orderJson.order.total, 24.0);
  assert.match(orderJson.order.id, /^OAK-\d+$/);
});
