import { IsOptional, IsUUID } from 'class-validator'
export class UpsertAttemptDto {
  @IsOptional() @IsUUID() id?: string
  @IsUUID() phaseId: string
}
