import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { PlayerService } from '../../application/player.service';
import { Player } from '../../domain/player';

@Controller('player')
export class PlayerController {

    constructor(private readonly playerService: PlayerService) {}

    @Get()
    getplayers() {
        return this.playerService.getPlayers();
    }

    @Post()
    createPlayer(@Body() player: Player) {
        return this.playerService.createPlayer(player)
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
