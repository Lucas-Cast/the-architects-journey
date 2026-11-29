import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../database/prisma.service'

@Injectable()
export class PhaseRepository {
  constructor(private readonly db: PrismaService) {}
  findMany<T extends Prisma.PhaseFindManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.PhaseFindManyArgs>,
  ) {
    return this.db.phase.findMany(args)
  }
  findFirst<T extends Prisma.PhaseFindFirstArgs>(
    args: Prisma.SelectSubset<T, Prisma.PhaseFindFirstArgs>,
  ) {
    return this.db.phase.findFirst(args)
  }
  upsert<T extends Prisma.PhaseUpsertArgs>(
    args: Prisma.SelectSubset<T, Prisma.PhaseUpsertArgs>,
  ) {
    return this.db.phase.upsert(args)
  }
  deleteMany<T extends Prisma.PhaseDeleteManyArgs>(
    args: Prisma.SelectSubset<T, Prisma.PhaseDeleteManyArgs>,
  ) {
    return this.db.phase.deleteMany(args)
  }
}
