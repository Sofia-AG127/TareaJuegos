import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import {ParticipantService} from './participant.service';
import {CreateParticipantDto} from './dto/create-participant.dto';
import {UpdateParticipantDto} from './dto/update-participant.dto';

@Controller('participant')
export class ParticipantController {
    constructor(private readonly participantService: ParticipantService) {}

    @Get()
    findAll(){
        return this.participantService.findAll()
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.participantService.findById(+id)
    }

    @Post()
    create(@Body() createParticipantDto: CreateParticipantDto) {
        return this.participantService.create(createParticipantDto)
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateParticipantDto: UpdateParticipantDto) {
        return this.participantService.update(+id,updateParticipantDto)
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.participantService.remove(+id)
    }
}
