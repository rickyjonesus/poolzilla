import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { GameService } from '../../application/tournament.service';

@Controller('game')
export class GameController {

    constructor(private readonly gameService: GameService) {}

    @Get()
    getGames() {
        return this.gameService.getGames();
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
