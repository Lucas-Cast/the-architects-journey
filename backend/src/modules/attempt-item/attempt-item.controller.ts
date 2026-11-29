import { Body, Controller, Delete, Get, Param, Post, Req } from '@nestjs/common'
import { Auth } from '../../shared/decorators/auth.decorator'
import { BatchDeleteDto } from '../../shared/dto/batch-delete.dto'
import { UpsertAttemptItemDto } from './attempt-item.dto'
import { AttemptItemService } from './attempt-item.service'

@Auth()
@Controller('attempt-items')
export class AttemptItemController {
  constructor(private readonly service: AttemptItemService) {}
  @Get() list(@Req() req: { user: { id: string } }) {
    return this.service.list(req.user.id)
  }
  @Get(':id') find(
    @Param('id') id: string,
    @Req() req: { user: { id: string } },
  ) {
    return this.service.find(id, req.user.id)
  }
  @Post() upsert(
    @Body() body: UpsertAttemptItemDto,
    @Req() req: { user: { id: string } },
  ) {
    return this.service.upsert(body, req.user.id)
  }
  @Delete() remove(
    @Body() body: BatchDeleteDto,
    @Req() req: { user: { id: string } },
  ) {
    return this.service.remove(body.ids, req.user.id)
  }
}
