import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from './oak-data';
import {
  addItemToCart,
  calculateCartSummary,
  createLocalOrder,
  createLocalReservation,
  filterMenuItems,
  formatJod,
  removeCartItem,
  updateCartItemQty,
  validateOrderInput,
  validateReservationInput,
} from './oak-logic';

test('filterMenuItems returns all items for "all" and narrows correctly per category', () => {
  assert.equal(filterMenuItems(MENU_ITEMS, 'all').length, 6);
  assert.equal(filterMenuItems(MENU_ITEMS, 'breakfast').length, 1);
  assert.equal(filterMenuItems(MENU_ITEMS, 'mains').length, 3);
  assert.equal(filterMenuItems(MENU_ITEMS, 'drinks').length, 2);
});

test('cart state transitions add, increment, decrement, and remove items cleanly', () => {
  let cart = addItemToCart([], 'breakfast');
  assert.deepEqual(cart, [{ id: 'breakfast', qty: 1 }]);

  cart = addItemToCart(cart, 'breakfast');
  assert.deepEqual(cart, [{ id: 'breakfast', qty: 2 }]);

  cart = addItemToCart(cart, 'coffee');
  assert.equal(cart.length, 2);

  cart = updateCartItemQty(cart, 'breakfast', -1);
  assert.deepEqual(cart, [
    { id: 'breakfast', qty: 1 },
    { id: 'coffee', qty: 1 },
  ]);

  cart = updateCartItemQty(cart, 'coffee', -1);
  assert.deepEqual(cart, [{ id: 'breakfast', qty: 1 }]);

  cart = removeCartItem(cart, 'breakfast');
  assert.deepEqual(cart, []);
});

test('calculateCartSummary computes subtotal, delivery fee by Amman area, and total accurately', () => {
  const empty = calculateCartSummary([], 'abdali');
  assert.deepEqual(empty, { itemCount: 0, subtotal: 0, deliveryFee: 0, total: 0 });

  const populated = calculateCartSummary(
    [
      { id: 'breakfast', qty: 1 }, // 14.50
      { id: 'coffee', qty: 2 }, // 6.50
    ],
    'abdali' // 1.50 fee
  );
  assert.equal(populated.itemCount, 3);
  assert.equal(populated.subtotal, 21.0);
  assert.equal(populated.deliveryFee, 1.5);
  assert.equal(populated.total, 22.5);

  const abdoun = calculateCartSummary([{ id: 'claypot', qty: 1 }], 'abdoun');
  assert.equal(abdoun.deliveryFee, 2.5);
  assert.equal(abdoun.total, 13.5);
});

test('formatJod formats currency for English and Arabic locales', () => {
  assert.equal(formatJod(14.5, 'en'), '14.50 JOD');
  assert.equal(formatJod(14.5, 'ar'), '14.50 د.أ');
});

test('validateReservationInput accepts valid slots and rejects invalid zone or time', () => {
  const ok = validateReservationInput({ zoneId: 'terrace', slotId: '4-20:30' });
  assert.equal(ok.valid, true);

  const badZone = validateReservationInput({ zoneId: 'rooftop', slotId: '4-20:30' });
  assert.equal(badZone.valid, false);

  const badSlot = validateReservationInput({ zoneId: 'lounge', slotId: '99-03:00' });
  assert.equal(badSlot.valid, false);
});

test('validateOrderInput rejects empty bags or invalid items and accepts valid orders', () => {
  const empty = validateOrderInput({ areaId: 'abdali', items: [] });
  assert.equal(empty.valid, false);

  const unknown = validateOrderInput({
    areaId: 'abdali',
    items: [{ id: 'unknown-dish', qty: 1 }],
  });
  assert.equal(unknown.valid, false);

  const valid = validateOrderInput({
    areaId: 'shmeisani',
    items: [{ id: 'halloumi', qty: 2 }],
  });
  assert.equal(valid.valid, true);
});

test('createLocalReservation and createLocalOrder produce valid static-demo confirmations', () => {
  const res = createLocalReservation({ zoneId: 'lounge', slotId: '2-20:00' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.match(res.reservation.id, /^OAK-T\d+$/);
    assert.equal(res.reservation.zoneId, 'lounge');
  }

  const ord = createLocalOrder({
    areaId: 'abdali',
    items: [{ id: 'breakfast', qty: 1 }],
  });
  assert.equal(ord.ok, true);
  if (ord.ok) {
    assert.match(ord.order.id, /^OAK-\d+$/);
    assert.equal(ord.order.subtotal, 14.5);
    assert.equal(ord.order.deliveryFee, 1.5);
    assert.equal(ord.order.total, 16.0);
  }
});
