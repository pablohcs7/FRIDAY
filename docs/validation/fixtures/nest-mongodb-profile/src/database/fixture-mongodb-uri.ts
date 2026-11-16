const expectedHost = '127.0.0.1';
const expectedPort = '35414';
const expectedDatabase = 'friday014';
const expectedUser = 'friday014_app';
const expectedPassword = 'friday014_app';

export function validateFixtureMongoUri(value: string | undefined): string {
  if (!value) {
    throw new Error('MONGODB_URI is required for the fixture');
  }

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('MONGODB_URI must be a valid MongoDB URI');
  }

  if (
    parsed.protocol !== 'mongodb:' ||
    parsed.hostname !== expectedHost ||
    parsed.port !== expectedPort ||
    parsed.pathname !== `/${expectedDatabase}` ||
    parsed.username !== expectedUser ||
    parsed.password !== expectedPassword ||
    parsed.hash !== ''
  ) {
    throw new Error('MONGODB_URI must target only this fixture database');
  }

  const params = [...parsed.searchParams.entries()];
  if (params.length !== 1 || params[0]?.[0] !== 'authSource' || params[0]?.[1] !== expectedDatabase) {
    throw new Error('MONGODB_URI may contain only authSource=friday014');
  }

  return value;
}
