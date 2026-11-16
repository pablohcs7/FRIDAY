const appDatabase = db.getSiblingDB('friday014');

appDatabase.createUser({
  user: 'friday014_app',
  pwd: 'friday014_app',
  roles: [{ role: 'readWrite', db: 'friday014' }],
});
