import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemsModule } from './items/items.module.js';
import { Item } from './items/item.entity.js';
import { readFixtureDatabaseUrl } from '../database/fixture-database-url.js';

const databaseUrl = readFixtureDatabaseUrl();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: databaseUrl,
      entities: [Item],
      migrations: ['dist/database/migrations/*.js'],
      synchronize: false,
      migrationsRun: false,
      retryAttempts: 1,
      connectTimeoutMS: 2_000,
    }),
    ItemsModule,
  ],
  providers: [
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    },
  ],
})
export class AppModule {}
