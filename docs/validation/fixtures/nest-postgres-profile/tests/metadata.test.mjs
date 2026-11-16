import assert from 'node:assert/strict';
import test from 'node:test';
import 'reflect-metadata';
import { CreateItemDto } from '../dist/src/items/create-item.dto.js';
import { ItemsController } from '../dist/src/items/items.controller.js';
import { ItemsService } from '../dist/src/items/items.service.js';

test('the compiled Nest entry emits constructor and DTO reflection metadata', () => {
  assert.deepEqual(Reflect.getMetadata('design:paramtypes', ItemsController), [ItemsService]);
  assert.deepEqual(
    Reflect.getMetadata('design:paramtypes', ItemsController.prototype, 'create'),
    [CreateItemDto],
  );
});
