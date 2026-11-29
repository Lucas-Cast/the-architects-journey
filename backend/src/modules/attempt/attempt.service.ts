import { ForbiddenException, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import { AttemptRepository } from './attempt.repository'
import { UpsertAttemptDto } from './attempt.dto'

@Injectable()
export class AttemptService {
  constructor(private readonly repository: AttemptRepository) {}
  list(userId: string) {
    return this.repository.findMany({ where: { playerId: userId } })
  }
  find(id: string, userId: string) {
    return this.repository.findFirst({ where: { id, ...{ playerId: userId } } })
  }
  async upsert(body: UpsertAttemptDto, userId: string) {
    if (
      body.id &&
      (await this.repository.findFirst({
        where: { id: body.id, playerId: { not: userId } },
      }))
    )
      throw new ForbiddenException()
    const { id = randomUUID(), ...data } = body
    return this.repository.upsert({
      where: { id },
      create: { id, ...data, playerId: userId },
      update: data,
    })
  }
  remove(ids: string[], userId: string) {
    return this.repository.deleteMany({
      where: { id: { in: ids }, ...{ playerId: userId } },
    })
  }
}
