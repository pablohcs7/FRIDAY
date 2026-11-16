export function readFixtureDatabaseUrl(): string {
  const value = process.env.DATABASE_URL;
  if (!value) throw new Error('DATABASE_URL is required for the disposable fixture');

  const url = new URL(value);
  const hasQueryOrFragment =
    url.search !== '' || url.hash !== '' || value.includes('?') || value.includes('#');
  const matchesFixture =
    (url.protocol === 'postgres:' || url.protocol === 'postgresql:') &&
    url.hostname === '127.0.0.1' &&
    url.port === '35413' &&
    url.username === 'friday' &&
    url.password === 'friday' &&
    url.pathname === '/friday' &&
    !hasQueryOrFragment;
  if (!matchesFixture) {
    throw new Error('DATABASE_URL must target the local FRIDAY-013 disposable database at 127.0.0.1:35413/friday without query parameters or fragments');
  }
  return url.toString();
}
