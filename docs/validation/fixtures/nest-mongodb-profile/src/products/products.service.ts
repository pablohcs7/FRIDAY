import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './create-product.dto.js';
import { Product, ProductDocument } from './product.schema.js';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private readonly products: Model<Product>) {}

  async create(input: CreateProductDto): Promise<ProductDocument> {
    try {
      return await this.products.create(input);
    } catch (error) {
      if (isDuplicateKeyError(error)) {
        throw new ConflictException('SKU already exists');
      }
      throw error;
    }
  }

  async findById(id: string): Promise<ProductDocument> {
    const product = await this.products.findById(id).exec();
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }
}

function isDuplicateKeyError(error: unknown): error is { code: number } {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
}
