import assert from 'node:assert/strict';
import test from 'node:test';
import { validateFixtureMongoUri } from '../src/database/fixture-mongodb-uri.js';

const validUri =
  'mongodb://friday014_app:friday014_app@127.0.0.1:35414/friday014?authSource=friday014';

test('accepts only the disposable fixture destination', () => {
  assert.equal(validateFixtureMongoUri(validUri), validUri);
});

test('rejects missing and malformed targets', () => {
  assert.throws(() => validateFixtureMongoUri(undefined), /required/);
  assert.throws(() => validateFixtureMongoUri('not a uri'), /valid MongoDB URI/);
});

test('rejects a different host, port, database, credentials, query, or fragment', () => {
  const invalidUris = [
    validUri.replace('127.0.0.1', 'localhost'),
    validUri.replace(':35414', ':27017'),
    validUri.replace('/friday014?', '/admin?'),
    validUri.replace('friday014_app:friday014_app', 'root:root'),
    `${validUri}&directConnection=true`,
    `${validUri}#other`,
  ];

  for (const uri of invalidUris) {
    assert.throws(() => validateFixtureMongoUri(uri), /only this fixture database|only authSource/);
  }
});
