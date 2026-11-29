import { Body, Controller, Delete, Get, Param, Post, Req } from '@nestjs/common'
import { Auth } from '../../shared/decorators/auth.decorator'
import { BatchDeleteDto } from '../../shared/dto/batch-delete.dto'
import { UpsertAttemptDto } from './attempt.dto'
import { AttemptService } from './attempt.service'

@Auth()
@Controller('attempts')
export class AttemptController {
  constructor(private readonly service: AttemptService) {}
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
    @Body() body: UpsertAttemptDto,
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
