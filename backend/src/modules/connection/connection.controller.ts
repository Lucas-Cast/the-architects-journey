import { Body, Controller, Delete, Get, Param, Post, Req } from '@nestjs/common'
import { Auth } from '../../shared/decorators/auth.decorator'
import { BatchDeleteDto } from '../../shared/dto/batch-delete.dto'
import { UpsertConnectionDto } from './connection.dto'
import { ConnectionService } from './connection.service'

@Auth()
@Controller('connections')
export class ConnectionController {
  constructor(private readonly service: ConnectionService) {}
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
    @Body() body: UpsertConnectionDto,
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
