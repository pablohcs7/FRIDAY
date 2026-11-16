import { test, expect } from '@playwright/test';
import { itemFormSchema, itemSchema, type Item, type ItemFormInput } from '../lib/item-schema';

test('W-04/W-05: empty form quantity becomes null; zero and status retain meaning', () => {
  const input: ItemFormInput = { name: '  Serra  ', quantity: '', status: 'maintenance' };
  const output: Item = itemFormSchema.parse(input);
  expect(output).toEqual({ name: 'Serra', quantity: null, status: 'maintenance' });
  expect(itemFormSchema.parse({ ...input, quantity: 0 }).quantity).toBe(0);
  expect(itemFormSchema.parse({ ...input, quantity: null }).quantity).toBeNull();
  expect(itemFormSchema.parse({ ...input, quantity: 999 }).quantity).toBe(999);
});

for (const quantity of [-1, 1.5, 1000, Number.NaN, Number.POSITIVE_INFINITY]) {
  test(`W-04: rejects out-of-contract quantity ${quantity}`, () => {
    expect(itemFormSchema.safeParse({ name: 'Serra', quantity, status: 'available' }).success).toBe(false);
  });
}

test('W-04: rejects invalid names, status, extra fields and unconverted wire quantity', () => {
  const valid = { name: 'Serra', quantity: null, status: 'available' };
  for (const name of ['', ' ', 'a', 'a'.repeat(81)]) expect(itemFormSchema.safeParse({ ...valid, name }).success).toBe(false);
  expect(itemFormSchema.safeParse({ ...valid, status: 'unknown' }).success).toBe(false);
  expect(itemSchema.safeParse({ ...valid, quantity: '' }).success).toBe(false);
  expect(itemSchema.safeParse({ ...valid, quantity: '0' }).success).toBe(false);
  expect(itemSchema.safeParse({ ...valid, extra: true }).success).toBe(false);
});
