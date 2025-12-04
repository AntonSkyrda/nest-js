import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
  Max,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTableDto {
  @ApiProperty({ example: 'wood' })
  @IsString()
  @MinLength(2)
  @MaxLength(55)
  type: string;
  @ApiProperty({ example: '10' })
  @IsNumber()
  @Min(10)
  @Max(1_000_000)
  width: number;
  @ApiProperty({ example: '10' })
  @IsNumber()
  @Min(10)
  @Max(1_000_000)
  height: number;
  @ApiProperty({ example: true })
  @IsBoolean()
  @IsOptional()
  inStock: boolean;
}
