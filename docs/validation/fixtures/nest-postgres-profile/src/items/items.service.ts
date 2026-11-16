import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateItemDto } from './create-item.dto.js';
import { Item } from './item.entity.js';

@Injectable()
export class ItemsService {
  constructor(@InjectRepository(Item) private readonly items: Repository<Item>) {}

  async create(input: CreateItemDto): Promise<Item> {
    const item = this.items.create({
      name: input.name,
      quantity: input.quantity ?? null,
      status: input.status,
    });
    return this.items.save(item);
  }

  async findOne(id: number): Promise<Item> {
    const item = await this.items.findOneBy({ id });
    if (!item) throw new NotFoundException('Item not found');
    return item;
  }
}
