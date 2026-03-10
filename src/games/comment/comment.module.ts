import { Module } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';
import {TypeOrmModule} from '@nestjs/typeorm';
import {Comment} from '../entities/comment.entity';
import {GameModule} from '../game/game.module';
import {UserModule} from '@/auth/user/user.module';

@Module({
  providers: [CommentService],
  imports: [TypeOrmModule.forFeature([Comment]), GameModule, UserModule],
  controllers: [CommentController]
})
export class CommentModule {}
