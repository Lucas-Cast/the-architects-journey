import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../database/prisma.service'

@Injectable()
export class AttemptRepository {
  constructor(private readonly db: PrismaService) {}
  findMany<T extends Prisma.AttemptFindManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptFindManyArgs>,
  ) {
    return this.db.attempt.findMany(args)
  }
  findFirst<T extends Prisma.AttemptFindFirstArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptFindFirstArgs>,
  ) {
    return this.db.attempt.findFirst(args)
  }
  upsert<T extends Prisma.AttemptUpsertArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptUpsertArgs>,
  ) {
    return this.db.attempt.upsert(args)
  }
  deleteMany<T extends Prisma.AttemptDeleteManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.AttemptDeleteManyArgs>,
  ) {
    return this.db.attempt.deleteMany(args)
  }
}
