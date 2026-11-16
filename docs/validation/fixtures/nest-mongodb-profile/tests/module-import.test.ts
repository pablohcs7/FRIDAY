import assert from 'node:assert/strict';
import test from 'node:test';
import mongoose from 'mongoose';

test('importing the app module does not open a database connection', async () => {
  delete process.env.MONGODB_URI;
  await import('../src/app.module.js');
  assert.equal(mongoose.connection.readyState, 0);
});
