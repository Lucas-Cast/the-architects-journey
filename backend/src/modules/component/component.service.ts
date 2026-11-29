import { Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import { ComponentRepository } from './component.repository'
import { UpsertComponentDto } from './component.dto'

@Injectable()
export class ComponentService {
  constructor(private readonly repository: ComponentRepository) {}
  list() {
    return this.repository.findMany({ where: {} })
  }
  find(id: string) {
    return this.repository.findFirst({ where: { id, ...{} } })
  }
  async upsert(body: UpsertComponentDto) {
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
