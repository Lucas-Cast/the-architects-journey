import { AttemptModule } from '../attempt/attempt.module'
import { AttemptItemRepository } from './attempt-item.repository'
import { Module } from '@nestjs/common'
import { AttemptItemController } from './attempt-item.controller'
import { AttemptItemService } from './attempt-item.service'

@Module({
  imports: [AttemptModule],
  controllers: [AttemptItemController],
  providers: [AttemptItemService, AttemptItemRepository],
  exports: [AttemptItemService],
})
export class AttemptItemModule {}
