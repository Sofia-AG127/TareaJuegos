import { Injectable } from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Participant} from '../entities/participant.entity';
import { UserService } from '../../auth/user/user.service';
import { SessionService } from '../session/session.service';
import {UpdateParticipantDto} from './dto/update-participant.dto';
import {Repository} from 'typeorm';
import {CreateParticipantDto} from './dto/create-participant.dto';

@Injectable()
export class ParticipantService {
    constructor(
        @InjectRepository(Participant)
        private readonly participantRepository: Repository<Participant>,
        private readonly userService: UserService,
        private readonly sessionService: SessionService
    ) {}

    findAll() {
        return this.participantRepository.find()
    }

    async update(id: number, updateParticipantDto: UpdateParticipantDto) {
        await this.participantRepository.update(id, updateParticipantDto)
        return this.participantRepository.findOne({ where: { id } })
    }

    async remove(id: number) {
        const result = await this.participantRepository.delete(id)
        if (result.affected) {
            return { id }
        }
        return null
    }

    async create(createParticipantDto: CreateParticipantDto) {
        const user = await this.userService.findById(createParticipantDto.userId)
        if (!user) {
            throw new Error('User not found')
        }
        
        const session = await this.sessionService.findById(createParticipantDto.sessionId)
        if (!session) {
            throw new Error('Session not found')
        }
        
        const newParticipant = this.participantRepository.create({
            score: createParticipantDto.score ?? 0,
            position: createParticipantDto.position,
            isWinner: createParticipantDto.winner ?? false,
            user,
            session
        })
        return this.participantRepository.save(newParticipant)
    }

    findById(id: number) {
        return this.participantRepository.findOneBy({id})
    }
}
