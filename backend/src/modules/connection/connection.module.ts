import { AttemptItemModule } from '../attempt-item/attempt-item.module'
import { ConnectionRepository } from './connection.repository'
import { Module } from '@nestjs/common'
import { ConnectionController } from './connection.controller'
import { ConnectionService } from './connection.service'

@Module({
  imports: [AttemptItemModule],
  controllers: [ConnectionController],
  providers: [ConnectionService, ConnectionRepository],
  exports: [ConnectionService],
})
export class ConnectionModule {}
