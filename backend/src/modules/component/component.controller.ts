import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common'
import { Auth } from '../../shared/decorators/auth.decorator'
import { BatchDeleteDto } from '../../shared/dto/batch-delete.dto'
import { UpsertComponentDto } from './component.dto'
import { ComponentService } from './component.service'

@Auth()
@Controller('components')
export class ComponentController {
  constructor(private readonly service: ComponentService) {}
  @Get() list() {
    return this.service.list()
  }
  @Get(':id') find(@Param('id') id: string) {
    return this.service.find(id)
  }
  @Post() upsert(@Body() body: UpsertComponentDto) {
    return this.service.upsert(body)
  }
  @Delete() remove(@Body() body: BatchDeleteDto) {
    return this.service.remove(body.ids)
  }
}
