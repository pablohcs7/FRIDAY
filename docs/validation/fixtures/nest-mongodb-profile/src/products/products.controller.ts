import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateProductDto } from './create-product.dto.js';
import { ParseObjectIdPipe } from './parse-object-id.pipe.js';
import { ProductDocument } from './product.schema.js';
import { ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Post()
  create(@Body() input: CreateProductDto): Promise<ProductDocument> {
    return this.products.create(input);
  }

  @Get(':id')
  findById(@Param('id', ParseObjectIdPipe) id: string): Promise<ProductDocument> {
    return this.products.findById(id);
  }
}
