import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { PlayerService } from '../../application/player.service';

@Controller('player')
export class PlayerController {

    constructor(private readonly playerService: PlayerService) {}

    @Get()
    getplayers() {
        return this.playerService.getPlayers();
    }

    @Post()
    createPlayer() {
        return 'This action adds a new player';
    }

    @Patch()
    updatePlayer() {
        return 'This action updates a player';
    }

    @Delete()
    removePlayer() {
        return 'This action removes a player';
    }
    
}
