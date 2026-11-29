import { BadRequestException, ForbiddenException } from '@nestjs/common'
import { AttemptItemService } from '../attempt-item/attempt-item.service'
import { ConnectionRepository } from './connection.repository'
import { ConnectionService } from './connection.service'

describe('ConnectionService', () => {
  const repository = { findFirst: jest.fn(), upsert: jest.fn() }
  const items = { findManyForPlayer: jest.fn() }
  const service = new ConnectionService(
    repository as unknown as ConnectionRepository,
    items as unknown as AttemptItemService,
  )
  const input = { sourceItemId: 'source', targetItemId: 'target' }

  beforeEach(() => jest.resetAllMocks())

  it('rejects endpoints from different attempts', async () => {
    items.findManyForPlayer.mockResolvedValue([
      { attemptId: 'a' },
      { attemptId: 'b' },
    ])
    await expect(service.upsert(input, 'player')).rejects.toBeInstanceOf(
      BadRequestException,
    )
    expect(repository.upsert).not.toHaveBeenCalled()
  })

  it('rejects changing another player connection', async () => {
    items.findManyForPlayer.mockResolvedValue([
      { attemptId: 'a' },
      { attemptId: 'a' },
    ])
    repository.findFirst.mockResolvedValue({ id: 'connection' })
    await expect(
      service.upsert({ ...input, id: 'connection' }, 'player'),
    ).rejects.toBeInstanceOf(ForbiddenException)
  })

  it('saves a connection between items in the same attempt', async () => {
    items.findManyForPlayer.mockResolvedValue([
      { attemptId: 'a' },
      { attemptId: 'a' },
    ])
    repository.upsert.mockResolvedValue({ id: 'connection' })
    await expect(service.upsert(input, 'player')).resolves.toEqual({
      id: 'connection',
    })
  })
})
