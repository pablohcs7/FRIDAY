import assert from 'node:assert/strict';
import test from 'node:test';
import { getModelToken } from '@nestjs/mongoose';
import type { INestApplication } from '@nestjs/common';
import type { Model } from 'mongoose';
import { bootstrap } from '../src/main.js';
import { Product } from '../src/products/product.schema.js';

const uri = process.env.MONGODB_URI;

test('HTTP validates, persists, reads, and enforces the real MongoDB unique index', {
  skip: !uri,
  timeout: 30_000,
}, async (context) => {
  assert.ok(uri);
  const app: INestApplication = await bootstrap();
  const model = app.get<Model<Product>>(getModelToken(Product.name));
  context.after(async () => {
    try {
      await model.deleteMany({});
    } finally {
      await app.close();
    }
  });

  await model.createIndexes();
  await model.deleteMany({});
  const indexes = await model.collection.listIndexes().toArray();
  assert.ok(indexes.some((index) => index.name === 'products_sku_unique' && index.unique));

  const serverAddress = app.getHttpServer().address();
  assert.ok(serverAddress && typeof serverAddress === 'object');
  const baseUrl = `http://127.0.0.1:${serverAddress.port}`;

  const createResponse = await fetch(`${baseUrl}/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: '  Workshop mug  ', sku: ' mug-014 ', priceCents: 1299 }),
  });
  assert.equal(createResponse.status, 201);
  const created = (await createResponse.json()) as { _id: string; name: string; sku: string; priceCents: number };
  assert.equal(created.name, 'Workshop mug');
  assert.equal(created.sku, 'MUG-014');

  const readResponse = await fetch(`${baseUrl}/products/${created._id}`);
  assert.equal(readResponse.status, 200);
  const read = (await readResponse.json()) as typeof created;
  assert.deepEqual(
    { _id: read._id, name: read.name, sku: read.sku, priceCents: read.priceCents },
    { _id: created._id, name: created.name, sku: created.sku, priceCents: created.priceCents },
  );

  const countBeforeInvalid = await model.countDocuments();
  for (const invalidBody of [
    { name: 'x', sku: 'BAD-SKU', priceCents: 100 },
    { name: 'Valid name', sku: 'BAD-SKU', priceCents: '100' },
    { name: 'Valid name', sku: 'BAD-SKU', priceCents: 100, extra: true },
  ]) {
    const response = await fetch(`${baseUrl}/products`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(invalidBody),
    });
    assert.equal(response.status, 400);
  }
  assert.equal(await model.countDocuments(), countBeforeInvalid);

  const duplicateResponse = await fetch(`${baseUrl}/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Duplicate mug', sku: 'MUG-014', priceCents: 1500 }),
  });
  assert.equal(duplicateResponse.status, 409);
  assert.equal(await model.countDocuments(), countBeforeInvalid);

  assert.equal((await fetch(`${baseUrl}/products/not-an-object-id`)).status, 400);
  assert.equal((await fetch(`${baseUrl}/products/507f1f77bcf86cd799439011`)).status, 404);
});
