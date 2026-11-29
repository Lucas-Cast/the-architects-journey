import { IsOptional, IsUUID } from 'class-validator'
export class UpsertConnectionDto {
  @IsOptional() @IsUUID() id?: string
  @IsUUID() sourceItemId: string
  @IsUUID() targetItemId: string
}
