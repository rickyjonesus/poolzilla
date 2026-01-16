import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { PlayerService } from '../../application/player.service';
import { Player } from '../../domain/player';
import { RegisterPlayerRequestModel } from './registerPlayer.request-model';
import { UpdatePlayerRequestModel } from './updatePlayer.request-model';

@Controller('player')
export class PlayerController {

    constructor(private readonly playerService: PlayerService) { }

    @Get()
    getPlayers() {
        return this.playerService.getPlayers();
    }

    @Get('nearby')
    getNearbyPlayers(@Query('lat') lat: number, @Query('lng') lng: number) {
        return this.playerService.getNearbyPlayers(Number(lat), Number(lng));
    }

    @Get(':id')
    getPlayerById(@Param('id') id: string) {
        return this.playerService.getPlayerById(id);
    }

    @Post()
    createPlayer(@Body() player: RegisterPlayerRequestModel) {
        const newPlayer = new Player(player.firstName, player.lastName, player.email, player.location);
        return this.playerService.createPlayer(newPlayer);
    }

    @Patch()
    updatePlayer(@Body() player: UpdatePlayerRequestModel) {
        const updatedPlayer = new Player(player.firstName, player.lastName, player.email);
        updatedPlayer.id = player.id;
        return this.playerService.updatePlayer(updatedPlayer);
    }

    @Delete(":id")
    removePlayer(@Param('id') id: string) {
        return this.playerService.deletePlayer(id);
    }

}
