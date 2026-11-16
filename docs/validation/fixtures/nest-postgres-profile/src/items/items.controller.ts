import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CreateItemDto } from './create-item.dto.js';
import { Item } from './item.entity.js';
import { ItemsService } from './items.service.js';

@Controller('items')
export class ItemsController {
  constructor(private readonly items: ItemsService) {}

  @Post()
  create(@Body() input: CreateItemDto): Promise<Item> {
    return this.items.create(input);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Item> {
    return this.items.findOne(id);
  }
}
