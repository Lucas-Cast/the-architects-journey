import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../database/prisma.service'

@Injectable()
export class ComponentRepository {
  constructor(private readonly db: PrismaService) {}
  findMany<T extends Prisma.ComponentFindManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.ComponentFindManyArgs>,
  ) {
    return this.db.component.findMany(args)
  }
  findFirst<T extends Prisma.ComponentFindFirstArgs>(
    args: Prisma.SelectSubset<T, Prisma.ComponentFindFirstArgs>,
  ) {
    return this.db.component.findFirst(args)
  }
  upsert<T extends Prisma.ComponentUpsertArgs>(
    args: Prisma.SelectSubset<T, Prisma.ComponentUpsertArgs>,
  ) {
    return this.db.component.upsert(args)
  }
  deleteMany<T extends Prisma.ComponentDeleteManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.ComponentDeleteManyArgs>,
  ) {
    return this.db.component.deleteMany(args)
  }
}
