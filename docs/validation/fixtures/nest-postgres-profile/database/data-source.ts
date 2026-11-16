import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Item } from '../src/items/item.entity.js';
import { readFixtureDatabaseUrl } from './fixture-database-url.js';

export default new DataSource({
  type: 'postgres',
  url: readFixtureDatabaseUrl(),
  entities: [Item],
  migrations: ['dist/database/migrations/*.js'],
  synchronize: false,
  migrationsRun: false,
});
