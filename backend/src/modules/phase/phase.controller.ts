import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common'
import { Auth } from '../../shared/decorators/auth.decorator'
import { BatchDeleteDto } from '../../shared/dto/batch-delete.dto'
import { UpsertPhaseDto } from './phase.dto'
import { PhaseService } from './phase.service'

@Auth()
@Controller('phases')
export class PhaseController {
  constructor(private readonly service: PhaseService) {}
  @Get() list() {
    return this.service.list()
  }
  @Get(':id') find(@Param('id') id: string) {
    return this.service.find(id)
  }
  @Post() upsert(@Body() body: UpsertPhaseDto) {
    return this.service.upsert(body)
  }
  @Delete() remove(@Body() body: BatchDeleteDto) {
    return this.service.remove(body.ids)
  }
}
