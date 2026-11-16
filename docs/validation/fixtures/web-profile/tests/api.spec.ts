import { test, expect } from '@playwright/test';

test('W-04: HTTP boundary validates independently and preserves zero/maintenance', async ({ request }) => {
  const response = await request.post('/api/items', { data: { name: '  Serra  ', quantity: 0, status: 'maintenance' } });
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ item: { name: 'Serra', quantity: 0, status: 'maintenance' } });
  const missingQuantity = await request.post('/api/items', { data: { name: 'Lima', quantity: null, status: 'available' } });
  expect(missingQuantity.status()).toBe(200);
  expect((await missingQuantity.json()).item.quantity).toBeNull();
});

test('W-04: malformed JSON and invalid direct payloads receive 400 without stack', async ({ request }) => {
  const malformed = await request.post('/api/items', { data: Buffer.from('{', 'utf8'), headers: { 'Content-Type': 'application/json' } });
  expect(malformed.status()).toBe(400);
  expect(await malformed.json()).toEqual({ error: 'JSON inválido.' });
  for (const payload of [
    { name: 'x', quantity: null, status: 'available' },
    { name: 'Serra', quantity: -1, status: 'available' },
    { name: 'Serra', quantity: 1.5, status: 'available' },
    { name: 'Serra', quantity: '', status: 'available' },
    { name: 'Serra', quantity: 0, status: 'unknown' },
    { name: 'Serra', quantity: 0, status: 'available', extra: true },
  ]) {
    const response = await request.post('/api/items', { data: payload });
    expect(response.status()).toBe(400);
    expect(await response.json()).not.toHaveProperty('stack');
  }
});
