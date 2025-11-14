import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { GameService } from '../../application/game.service';
import { Game } from '../../domain/game';

@Controller('game')
export class GameController {

    constructor(private readonly gameService: GameService) {}

    @Get()
    getGames() {
        return this.gameService.getGames();
    }

    @Post()
    createGame(@Body() game: Game) {
        return this.gameService.addGame(game);
    }

    @Patch()
    updateGame() {
        return 'This action updates a game';
    }

    @Delete()
    removeGame() {
        return 'This action removes a game';
    }
    
}


