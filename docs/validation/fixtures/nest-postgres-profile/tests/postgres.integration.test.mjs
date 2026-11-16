import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Item } from '../dist/src/items/item.entity.js';

const databaseUrl = process.env.DATABASE_URL;

test('HTTP contract and persistence against the explicitly migrated PostgreSQL database', {
  skip: databaseUrl ? false : 'DATABASE_URL is unset; PostgreSQL integration not run',
}, async () => {
  const { AppModule } = await import('../dist/src/app.module.js');
  let app;
  try {
    const { NestFactory } = await import('@nestjs/core');
    app = await NestFactory.create(AppModule, { logger: false });
    await app.listen(0, '127.0.0.1');
    const address = app.getHttpServer().address();
    assert.ok(address && typeof address === 'object');
    const baseUrl = `http://127.0.0.1:${address.port}`;
    const dataSource = app.get(DataSource);
    const items = dataSource.getRepository(Item);
    const initialCount = await items.count();
    const submittedName = `  FRIDAY-013 ${randomUUID()}  `;

    const valid = await fetch(`${baseUrl}/items`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: submittedName, quantity: '3', status: 'available' }),
    });
    assert.equal(valid.status, 201);
    const created = await valid.json();
    assert.equal(created.name, submittedName.trim());
    assert.equal(created.quantity, 3);
    assert.equal((await items.count()), initialCount + 1);

    const read = await fetch(`${baseUrl}/items/${created.id}`);
    assert.equal(read.status, 200);
    assert.deepEqual(await read.json(), created);

    const invalidPayloads = [
      { name: 'Brake cable', status: 'available', unexpected: true },
      { name: 'x', status: 'available' },
      { name: 'Brake cable', quantity: '', status: 'available' },
      { name: 'Brake cable', quantity: true, status: 'available' },
      { name: 'Brake cable', quantity: null, status: 'available' },
      { name: 'Brake cable', quantity: -1, status: 'available' },
      { name: 'Brake cable', quantity: 1000, status: 'available' },
      { name: 'Brake cable', quantity: 1.5, status: 'retired' },
    ];
    for (const payload of invalidPayloads) {
      const response = await fetch(`${baseUrl}/items`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(response.status, 400);
    }
    assert.equal((await items.count()), initialCount + 1, 'invalid requests must not persist rows');

    const malformedId = await fetch(`${baseUrl}/items/nope`);
    assert.equal(malformedId.status, 400);
    const missingId = await fetch(`${baseUrl}/items/2147483000`);
    assert.equal(missingId.status, 404);
  } finally {
    if (app) await app.close();
  }
});
