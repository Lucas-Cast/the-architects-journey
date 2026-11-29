import { Prisma } from '@prisma/client'
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common'
import { randomUUID } from 'crypto'
import { AttemptItemRepository } from './attempt-item.repository'
import { AttemptService } from '../attempt/attempt.service'
import { UpsertAttemptItemDto } from './attempt-item.dto'

@Injectable()
export class AttemptItemService {
  constructor(
    private readonly repository: AttemptItemRepository,
    private readonly attemptService: AttemptService,
  ) {}
  list(userId: string) {
    return this.repository.findMany({
      where: { attempt: { playerId: userId } },
    })
  }
  find(id: string, userId: string) {
    return this.repository.findFirst({
      where: { id, ...{ attempt: { playerId: userId } } },
    })
  }
  findManyForPlayer(ids: string[], userId: string) {
    return this.repository.findMany({
      where: { id: { in: ids }, attempt: { playerId: userId } },
    })
  }
  async upsert(body: UpsertAttemptItemDto, userId: string) {
    if (!(await this.attemptService.find(body.attemptId, userId)))
      throw new ForbiddenException()
    if (body.id) {
      const existing = await this.repository.findUnique({
        where: { id: body.id },
        include: { attempt: true, incoming: true, outgoing: true },
      })
      if (existing && existing.attempt.playerId !== userId)
        throw new ForbiddenException()
      if (
        existing &&
        existing.attemptId !== body.attemptId &&
        (existing.incoming.length || existing.outgoing.length)
      )
        throw new BadRequestException(
          'Remove connections before moving an item',
        )
    }
    const { id = randomUUID(), configuration, ...rest } = body
    const data = {
      ...rest,
      ...(configuration === undefined
        ? {}
        : {
            configuration:
              configuration === null ? Prisma.DbNull : configuration,
          }),
    }
    return this.repository.upsert({
      where: { id },
      create: { id, ...data },
      update: data,
    })
  }
  remove(ids: string[], userId: string) {
    return this.repository.deleteMany({
      where: { id: { in: ids }, ...{ attempt: { playerId: userId } } },
    })
  }
}
