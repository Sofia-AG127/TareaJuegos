import { Injectable } from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Game} from '../entities/game.entity';
import {Repository} from 'typeorm';
import {UserService} from '@/auth/user/user.service';
import { UpdateGameDto } from './dto/update-game.dto';
import {CreateGameDto} from './dto/create-game.dto';

@Injectable()
export class GameService {
    constructor (
        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,
        private readonly userService: UserService,
    ) {}

    findAll() {
        return this.gameRepository.find()
    }

    findById(id: number) {
        return this.gameRepository.findOneBy({id})
    }

    async update(id: number, updateGameDto: UpdateGameDto) {
        const updateData: any = { ...updateGameDto }
        if (updateGameDto.createdBy) {
            const user = await this.userService.findById(updateGameDto.createdBy)
            if (!user) {
                throw new Error('User not found')
            }
            updateData.user = user
            delete updateData.userId
        }
        await this.gameRepository.update(id, updateData)
        return this.gameRepository.findOneBy({ id })
    }

    async remove(id: number) {
        const result = await this.gameRepository.delete(id)
        if (result.affected) {
            return {id}
        }
        return null
    }

    async create(createGameDto: CreateGameDto) {
        const user = await this.userService.findById(createGameDto.createdBy)
        if (!user) {
            throw new Error('User not found')
        }
        
        const newGame = this.gameRepository.create({
            ...createGameDto,
            createdBy: user
        })
        return this.gameRepository.save(newGame)
    }    
}
