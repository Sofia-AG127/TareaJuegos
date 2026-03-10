import { Body, Controller, Param, Patch, Delete, Post, Get } from '@nestjs/common';
import {SessionService} from './session.service';
import {CreateSessionDto} from './dto/create-session.dto';
import {UpdateSessionDto} from './dto/update-session.dto';

@Controller('session')
export class SessionController {
    constructor(private readonly sessionService: SessionService) {}

    @Get()
    findAll() {
        return this.sessionService.findAll()
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.sessionService.findById(+id)
    }

    @Post()
    create(@Body() createSessionDto: CreateSessionDto) {
        return this.sessionService.create(createSessionDto)
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateSessionDto: UpdateSessionDto) {
        return this.sessionService.update(+id,updateSessionDto)
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.sessionService.remove(+id)
    }
}
