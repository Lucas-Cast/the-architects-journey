import { Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import { PhaseRepository } from './phase.repository'
import { UpsertPhaseDto } from './phase.dto'

@Injectable()
export class PhaseService {
  constructor(private readonly repository: PhaseRepository) {}
  list() {
    return this.repository.findMany({ where: {} })
  }
  find(id: string) {
    return this.repository.findFirst({ where: { id, ...{} } })
  }
  async upsert(body: UpsertPhaseDto) {
    const { id = randomUUID(), ...data } = body
    return this.repository.upsert({
      where: { id },
      create: { id, ...data },
      update: data,
    })
  }
  remove(ids: string[]) {
    return this.repository.deleteMany({ where: { id: { in: ids }, ...{} } })
  }
}
