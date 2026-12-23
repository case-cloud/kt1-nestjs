import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Ноутбук', description: 'Название товара' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 50000, description: 'Цена товара' })
  @IsNumber()
  price: number;

  @ApiPropertyOptional({ example: 'electronics', description: 'Категория товара' })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({ example: 'Игровой ноутбук', description: 'Описание товара' })
  @IsString()
  @IsOptional()
  description?: string;
}