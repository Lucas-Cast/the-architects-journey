import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../database/prisma.service'

@Injectable()
export class AttemptItemRepository {
  constructor(private readonly db: PrismaService) {}
  findMany<T extends Prisma.AttemptItemFindManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptItemFindManyArgs>,
  ) {
    return this.db.attemptItem.findMany(args)
  }
  findFirst<T extends Prisma.AttemptItemFindFirstArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptItemFindFirstArgs>,
  ) {
    return this.db.attemptItem.findFirst(args)
  }
  upsert<T extends Prisma.AttemptItemUpsertArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptItemUpsertArgs>,
  ) {
    return this.db.attemptItem.upsert(args)
  }
  deleteMany<T extends Prisma.AttemptItemDeleteManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptItemDeleteManyArgs>,
  ) {
    return this.db.attemptItem.deleteMany(args)
  }
  findUnique<T extends Prisma.AttemptItemFindUniqueArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptItemFindUniqueArgs>,
  ) {
    return this.db.attemptItem.findUnique(args)
  }
}
