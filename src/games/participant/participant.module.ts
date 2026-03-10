import { Module } from '@nestjs/common';
import { ParticipantService } from './participant.service';
import { ParticipantController } from './participant.controller';
import {TypeOrmModule} from '@nestjs/typeorm';
import {Participant} from '../entities/participant.entity';
import {UserModule} from '@/auth/user/user.module';
import {SessionModule} from '../session/session.module';

@Module({
  providers: [ParticipantService],
  imports: [TypeOrmModule.forFeature([Participant]), UserModule, SessionModule],
  exports: [ParticipantService],
  controllers: [ParticipantController]
})
export class ParticipantModule {}
