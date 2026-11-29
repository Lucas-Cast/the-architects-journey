import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AuthModule } from './auth/auth.module'
import { UsersModule } from './modules/users/users.module'
import { DatabaseModule } from './modules/database/database.module'
import { PhaseModule } from './modules/phase/phase.module'
import { ComponentModule } from './modules/component/component.module'
import { AttemptModule } from './modules/attempt/attempt.module'
import { AttemptItemModule } from './modules/attempt-item/attempt-item.module'
import { ConnectionModule } from './modules/connection/connection.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    PhaseModule,
    ComponentModule,
    AttemptModule,
    AttemptItemModule,
    ConnectionModule,
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
