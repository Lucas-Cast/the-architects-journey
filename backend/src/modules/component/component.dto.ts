import { Prisma } from '@prisma/client'
import {
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator'
export class UpsertComponentDto {
  @IsOptional() @IsUUID() id?: string
  @IsString() name: string
  @IsString() description: string
  @IsString() type: string
  @IsInt() @Min(0) cost: number
  @IsObject() properties: Prisma.InputJsonObject
}
