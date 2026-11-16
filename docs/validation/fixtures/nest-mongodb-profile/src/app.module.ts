import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { validateFixtureMongoUri } from './database/fixture-mongodb-uri.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: () => ({
        uri: validateFixtureMongoUri(process.env.MONGODB_URI),
        autoIndex: false,
        autoCreate: false,
        serverSelectionTimeoutMS: 3000,
      }),
    }),
    ProductsModule,
  ],
})
export class AppModule {}
