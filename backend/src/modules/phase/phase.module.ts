import { PhaseRepository } from './phase.repository'
import { Module } from '@nestjs/common'
import { PhaseController } from './phase.controller'
import { PhaseService } from './phase.service'

@Module({
  controllers: [PhaseController],
  providers: [PhaseService, PhaseRepository],
  exports: [PhaseService],
})
export class PhaseModule {}
