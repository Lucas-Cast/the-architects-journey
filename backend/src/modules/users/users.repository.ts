import { Injectable } from '@nestjs/common'
import { PrismaService } from '../database/prisma.service'
import { CreateOAuthUserDto } from './dto/create-oauth-user.dto'
import { CreateUserDto } from './dto/create-user.dto'
import { UpdateUserDto } from './dto/update-user.dto'
import { AuthProviderName } from './schemas/auth-provider.schema'

const publicUser = {
  id: true, email: true, name: true, character: true,
  deletedAt: true, createdAt: true, updatedAt: true,
} as const

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateUserDto & { password: string }) {
    return this.prisma.user.create({
      data: { ...data, providers: { create: { provider: AuthProviderName.LOCAL } } },
      select: publicUser,
    })
  }

  async findOrCreateOAuthUser(data: CreateOAuthUserDto) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.upsert({
        where: { email: data.email },
        create: { email: data.email, name: data.name },
        update: {},
      })
      if (user.deletedAt) throw new Error('Cannot authenticate a deleted user')
      const existing = await tx.authProvider.findUnique({
        where: { provider_providerId: { provider: data.provider, providerId: data.providerId } },
      })
      if (existing && existing.userId !== user.id) throw new Error('OAuth provider already linked to another user')
      if (!existing) {
        await tx.authProvider.create({ data: { userId: user.id, provider: data.provider, providerId: data.providerId } })
      }
      return user
    })
  }

  findAll() {
    return this.prisma.user.findMany({ where: { deletedAt: null }, select: publicUser })
  }

  findById(id: string) {
    return this.prisma.user.findFirst({ where: { id, deletedAt: null }, select: publicUser })
  }

  findByEmail(email: string) {
    return this.prisma.user.findFirst({ where: { email, deletedAt: null } })
  }

  async update(id: string, data: UpdateUserDto) {
    const result = await this.prisma.user.updateMany({ where: { id, deletedAt: null }, data })
    return result.count ? this.findById(id) : null
  }

  async softDelete(id: string) {
    const result = await this.prisma.user.updateMany({ where: { id, deletedAt: null }, data: { deletedAt: new Date() } })
    return result.count ? this.prisma.user.findUnique({ where: { id }, select: publicUser }) : null
  }
}
