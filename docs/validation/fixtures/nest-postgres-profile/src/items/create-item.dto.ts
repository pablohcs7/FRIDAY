import { Transform } from 'class-transformer';
import { IsEnum, IsInt, IsString, Length, Max, Min, ValidateIf } from 'class-validator';
import { ItemStatus } from './item-status.js';

export class CreateItemDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(2, 80)
  name!: string;

  @Transform(({ value }: { value: unknown }) => {
    if (typeof value !== 'string') return value;
    const normalized = value.trim();
    return /^[+-]?\d+$/.test(normalized) ? Number(normalized) : value;
  })
  @ValidateIf((_object, value: unknown) => value !== undefined)
  @IsInt()
  @Min(0)
  @Max(999)
  quantity?: number;

  @IsEnum(ItemStatus)
  status!: ItemStatus;
}
