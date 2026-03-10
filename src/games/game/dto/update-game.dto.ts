import {PartialType} from '@nestjs/mapped-types'
import {CreateGameDto} from '@/games/game/dto/create-game.dto';

export class UpdateGameDto extends PartialType(CreateGameDto) {}