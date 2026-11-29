import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common'
import { randomUUID } from 'crypto'
import { ConnectionRepository } from './connection.repository'
import { AttemptItemService } from '../attempt-item/attempt-item.service'
import { UpsertConnectionDto } from './connection.dto'

@Injectable()
export class ConnectionService {
  constructor(
    private readonly repository: ConnectionRepository,
    private readonly attemptItemService: AttemptItemService,
  ) {}
  list(userId: string) {
    return this.repository.findMany({
      where: { sourceItem: { attempt: { playerId: userId } } },
    })
  }
  find(id: string, userId: string) {
    return this.repository.findFirst({
      where: { id, ...{ sourceItem: { attempt: { playerId: userId } } } },
    })
  }
  async upsert(body: UpsertConnectionDto, userId: string) {
    if (body.sourceItemId === body.targetItemId)
      throw new BadRequestException('Connection endpoints must differ')
    const items = await this.attemptItemService.findManyForPlayer(
      [body.sourceItemId, body.targetItemId],
      userId,
    )
    if (items.length !== 2 || items[0].attemptId !== items[1].attemptId)
      throw new BadRequestException(
        'Connection endpoints must belong to the same attempt',
      )
    if (
      body.id &&
      (await this.repository.findFirst({
        where: {
          id: body.id,
          sourceItem: { attempt: { playerId: { not: userId } } },
        },
      }))
    )
      throw new ForbiddenException()
    const { id = randomUUID(), ...data } = body
    return this.repository.upsert({
      where: { id },
      create: { id, ...data },
      update: data,
    })
  }
  remove(ids: string[], userId: string) {
    return this.repository.deleteMany({
      where: {
        id: { in: ids },
        ...{ sourceItem: { attempt: { playerId: userId } } },
      },
    })
  }
}
