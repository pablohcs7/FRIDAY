import 'reflect-metadata';
import assert from 'node:assert/strict';
import test from 'node:test';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateItemDto } from '../src/items/create-item.dto.js';
import { ItemStatus } from '../src/items/item-status.js';

test('trims a valid name and preserves integer quantity', async () => {
  const dto = plainToInstance(CreateItemDto, {
    name: '  Brake cable  ',
    quantity: 3,
    status: ItemStatus.Available,
  });
  assert.deepEqual(await validate(dto), []);
  assert.equal(dto.name, 'Brake cable');
  assert.equal(dto.quantity, 3);
});

test('accepts omitted optional quantity', async () => {
  const dto = plainToInstance(CreateItemDto, {
    name: 'Brake cable',
    status: ItemStatus.Maintenance,
  });
  assert.deepEqual(await validate(dto), []);
  assert.equal(dto.quantity, undefined);
});

test('rejects invalid name, fractional/out-of-range quantity, and unknown status', async () => {
  const dto = plainToInstance(CreateItemDto, {
    name: ' x ',
    quantity: 1.5,
    status: 'retired',
  });
  const errors = await validate(dto);
  assert.deepEqual(new Set(errors.map((error) => error.property)), new Set(['name', 'quantity', 'status']));
});

test('does not silently convert malformed quantity to an accepted number', async () => {
  const dto = plainToInstance(CreateItemDto, {
    name: 'Brake cable',
    quantity: 'not-a-number',
    status: ItemStatus.Available,
  });
  assert.equal((await validate(dto)).some((error) => error.property === 'quantity'), true);
});

test('the configured pipe transforms a valid payload and rejects unknown properties', async () => {
  const pipe = new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true });
  const metadata = { type: 'body' as const, metatype: CreateItemDto, data: '' };
  const transformed = await pipe.transform(
    { name: '  Brake cable  ', quantity: '3', status: ItemStatus.Available },
    metadata,
  );
  assert.ok(transformed instanceof CreateItemDto);
  assert.equal(transformed.name, 'Brake cable');
  assert.equal(transformed.quantity, 3);

  const invalidPayloads: unknown[] = [
    { name: 'Brake cable', status: ItemStatus.Available, unexpected: true },
    { name: 'Brake cable', quantity: '', status: ItemStatus.Available },
    { name: 'Brake cable', quantity: ' ', status: ItemStatus.Available },
    { name: 'Brake cable', quantity: true, status: ItemStatus.Available },
    { name: 'Brake cable', quantity: false, status: ItemStatus.Available },
    { name: 'Brake cable', quantity: null, status: ItemStatus.Available },
  ];
  for (const payload of invalidPayloads) {
    await assert.rejects(pipe.transform(payload, metadata), BadRequestException);
  }
});
