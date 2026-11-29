import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../database/prisma.service'

@Injectable()
export class ConnectionRepository {
  constructor(private readonly db: PrismaService) {}
  findMany<T extends Prisma.ConnectionFindManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.ConnectionFindManyArgs>,
  ) {
    return this.db.connection.findMany(args)
  }
  findFirst<T extends Prisma.ConnectionFindFirstArgs>(
    args: Prisma.SelectSubset<T, Prisma.ConnectionFindFirstArgs>,
  ) {
    return this.db.connection.findFirst(args)
  }
  upsert<T extends Prisma.ConnectionUpsertArgs>(
    args: Prisma.SelectSubset<T, Prisma.ConnectionUpsertArgs>,
  ) {
    return this.db.connection.upsert(args)
  }
  deleteMany<T extends Prisma.ConnectionDeleteManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.ConnectionDeleteManyArgs>,
  ) {
    return this.db.connection.deleteMany(args)
  }
}
