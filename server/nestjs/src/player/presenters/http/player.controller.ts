import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PlayerService } from '../../application/player.service';
import { Player } from '../../domain/player';
import { RegisterPlayerRequestModel } from '../../domain/registerPlayer.request-model';

@Controller('player')
export class PlayerController {

    constructor(private readonly playerService: PlayerService) { }

    @Get()
    getPlayers() {
        return this.playerService.getPlayers();
    }

    @Get(':id')
    getPlayerById(@Param('id') id: string) {
        return this.playerService.getPlayerById(id);
    }

    @Post()
    createPlayer(@Body() player: RegisterPlayerRequestModel) {

        this.playerService.createPlayer(player);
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
