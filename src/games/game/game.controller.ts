import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import {GameService} from './game.service';
import {CreateGameDto} from './dto/create-game.dto';
import {UpdateGameDto} from './dto/update-game.dto';

@Controller('game')
export class GameController {
    constructor(private readonly gameService: GameService) {}

    @Get()
    findAll() {
        return this.gameService.findAll()
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.gameService.findById(+id)
    }

    @Post()
    create(@Body() createGameDto: CreateGameDto) {
        return this.gameService.create(createGameDto)
    }

    @Patch(':id')
    update(@Param('id')id: string, @Body() updateGameDto: UpdateGameDto) {
        return this.gameService.update(+id, updateGameDto)
    }

    @Delete(':id')
    remove(@Param('id')id: string) {
        return this.gameService.remove(+id)
    }
}
