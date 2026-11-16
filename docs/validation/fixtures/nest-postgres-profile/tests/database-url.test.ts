import assert from 'node:assert/strict';
import test from 'node:test';
import { readFixtureDatabaseUrl } from '../database/fixture-database-url.js';

function withDatabaseUrl<T>(value: string | undefined, action: () => T): T {
  const previous = process.env.DATABASE_URL;
  if (value === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = value;
  try {
    return action();
  } finally {
    if (previous === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = previous;
  }
}

test('accepts only the fixture loopback URL', () => {
  const url = 'postgres://friday:friday@127.0.0.1:35413/friday';
  assert.equal(withDatabaseUrl(url, () => readFixtureDatabaseUrl()), url);
});

test('rejects absent, remote, and non-fixture database targets', () => {
  assert.throws(() => withDatabaseUrl(undefined, () => readFixtureDatabaseUrl()), /DATABASE_URL is required/);
  for (const url of [
    'postgres://friday:friday@db.example.com:35413/friday',
    'postgres://friday:friday@127.0.0.1:5432/friday',
    'postgres://friday:friday@127.0.0.1:35413/other',
    'postgres://friday:friday@127.0.0.1:35413/friday?host=db.example.com&port=5432&user=other&password=other',
    'postgres://friday:friday@127.0.0.1:35413/friday?options=-csearch_path%3Dother',
    'postgres://friday:friday@127.0.0.1:35413/friday?',
    'postgres://friday:friday@127.0.0.1:35413/friday#fragment',
  ]) {
    assert.throws(() => withDatabaseUrl(url, () => readFixtureDatabaseUrl()), /without query parameters or fragments/);
  }
});
