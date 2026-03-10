import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Session } from '../entities/session.entity';
import { Repository } from 'typeorm';
import { GameService } from '../game/game.service';
import { UserService } from '@/auth/user/user.service';
import { UpdateSessionDto } from './dto/update-session.dto';
import { CreateSessionDto } from './dto/create-session.dto';

@Injectable()
export class SessionService {
    constructor(
        @InjectRepository(Session)
        private readonly sessionRepository: Repository<Session>,
        private readonly gameService: GameService,
        private readonly userService: UserService,
    ) {}

    findAll() {
        return this.sessionRepository.find();
    }


    async update(id: number, updateSessionDto: UpdateSessionDto) {
        await this.sessionRepository.update(id, updateSessionDto);
        return this.sessionRepository.findOne({
            where: { id },
            relations: ['host', 'game'],
        });
    }

    async remove(id: number) {
        const result = await this.sessionRepository.delete(id);
        if (result.affected) {
            return { id };
        }
        return null;
    }

    async create(createSessionDto: CreateSessionDto) {
        const host = await this.userService.findById(createSessionDto.hostId);
        if (!host) {
            throw new Error('User not found');
        }

        const game = await this.gameService.findById(createSessionDto.gameId);
        if (!game) {
            throw new Error('Game not found');
        }

        const newSession = this.sessionRepository.create({
            status: createSessionDto.status,
            notes: createSessionDto.notes,
            host,
            game,
        });
        return this.sessionRepository.save(newSession);
    }

    findById(id: number) {
        return this.sessionRepository.findOneBy({ id });
    }
}
