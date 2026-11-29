import { Prisma } from '@prisma/client'
import {
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator'
export class UpsertAttemptItemDto {
  @IsOptional() @IsUUID() id?: string
  @IsUUID() attemptId: string
  @IsUUID() componentId: string
  @IsInt() @Min(1) quantity: number
  @IsOptional() @IsString() responsibility?: string | null
  @IsOptional() @IsObject() configuration?: Prisma.InputJsonObject | null
}
