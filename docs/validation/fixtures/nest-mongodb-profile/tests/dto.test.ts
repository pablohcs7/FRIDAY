import assert from 'node:assert/strict';
import test from 'node:test';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { CreateProductDto } from '../src/products/create-product.dto.js';

test('trims product strings and normalizes SKU', () => {
  const dto = plainToInstance(CreateProductDto, {
    name: '  Workshop mug  ',
    sku: ' mug-014 ',
    priceCents: 1299,
  });

  assert.deepEqual(validateSync(dto), []);
  assert.equal(dto.name, 'Workshop mug');
  assert.equal(dto.sku, 'MUG-014');
});

test('rejects a string amount, malformed SKU, and short name', () => {
  const dto = plainToInstance(CreateProductDto, {
    name: 'x',
    sku: 'contains spaces',
    priceCents: '1299',
  });
  const errors = validateSync(dto);
  assert.deepEqual(errors.map((error) => error.property).sort(), ['name', 'priceCents', 'sku']);
});
