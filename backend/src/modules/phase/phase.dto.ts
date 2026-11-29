import { IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator'
export class UpsertPhaseDto {
  @IsOptional() @IsUUID() id?: string
  @IsString() title: string
  @IsString() description: string
  @IsInt() @Min(0) minimumRequestsPerMinute: number
  @IsInt() @Min(0) maximumBudget: number
}
