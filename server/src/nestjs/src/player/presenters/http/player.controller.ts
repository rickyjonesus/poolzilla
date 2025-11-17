import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PlayerService } from '../../application/player.service';
import { Player } from '../../domain/player';
import { get } from 'mongoose';

@Controller('player')
export class PlayerController {

    constructor(private readonly playerService: PlayerService) {}

    @Get()
    getplayers() {
        return this.playerService.getPlayers();
    }

    @Get(':id')
    getPlayerById(@Param('id') id: string) {
        return this.playerService.getPlayerById(id);
    }   
    
    @Post()
    createPlayer(@Body() player: Player) {
        return this.playerService.createPlayer(player)
    }

    @Patch()
    updatePlayer(@Body() player: Player) {
        return this.playerService.updatePlayer(player);
    }

    @Delete()
    removePlayer(@Body() player: Player) {
        return this.playerService.deletePlayer(player);
    }
    
}
