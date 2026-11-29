import { ArrayNotEmpty, IsArray, IsUUID } from 'class-validator'

export class BatchDeleteDto {
  @IsArray() @ArrayNotEmpty() @IsUUID('all', { each: true }) ids: string[]
}
