import { Injectable } from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Comment} from '../entities/comment.entity';
import { UserService } from '../../auth/user/user.service';
import {UpdateCommentDto} from './dto/update-comment.dto';
import {CreateCommentDto} from './dto/create-comment.dto';

@Injectable()
export class CommentService {
    constructor(
        @InjectRepository(Comment)
        private readonly commentRepository: Repository<Comment>,
        private readonly userService: UserService
    ) {}

    findAll() {
        return this.commentRepository.find()
    }

    findById(id: number) {
        return this.commentRepository.findOneBy({id})
    }

    async update(id: number, updateCommentDto: UpdateCommentDto) {
        await this.commentRepository.update(id, updateCommentDto)
        return this.commentRepository.findOne({ where: { id } })
    }

    async create(createCommentDto: CreateCommentDto) {
        const user = await this.userService.findById(createCommentDto.userId)
        if (!user) {
            throw new Error('User not found')
        }
        
        const newComment = this.commentRepository.create({
            content: createCommentDto.content,
            user,
            game: { id: createCommentDto.gameId }
        })
        return this.commentRepository.save(newComment)
    }

    async remove(id: number) {
        const result = await this.commentRepository.delete(id)
        if (result.affected) {
            return { id }
        }
        return null
    }
}