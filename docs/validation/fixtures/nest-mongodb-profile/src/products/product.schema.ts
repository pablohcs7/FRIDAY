import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ collection: 'products', strict: 'throw', timestamps: true })
export class Product {
  @Prop({ required: true, minlength: 2, maxlength: 80 })
  name!: string;

  @Prop({ required: true, match: /^[A-Z0-9][A-Z0-9-]{2,31}$/ })
  sku!: string;

  @Prop({ required: true, min: 1, validate: Number.isInteger })
  priceCents!: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ sku: 1 }, { unique: true, name: 'products_sku_unique' });
