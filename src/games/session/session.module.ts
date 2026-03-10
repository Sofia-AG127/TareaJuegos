import { Module } from '@nestjs/common';
import { SessionService } from './session.service';
import { SessionController } from './session.controller';
import {TypeOrmModule} from '@nestjs/typeorm';
import {Session} from '../entities/session.entity';
import {GameModule} from '../game/game.module';
import {UserModule} from '@/auth/user/user.module';

@Module({
  providers: [SessionService],
  imports: [TypeOrmModule.forFeature([Session]), GameModule, UserModule],
  exports: [SessionService],
  controllers: [SessionController]
})
export class SessionModule {}
