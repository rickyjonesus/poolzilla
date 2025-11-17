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

    @Get(':id')
    getGameById(@Body('id') id: number) {
        return this.gameService.getGameById(id);
    }

    @Post()
    createGame(@Body() game: Game) {
        return this.gameService.addGame(game);
    }

    @Patch()
    updateGame(@Body() game: Game) {
        return this.gameService.updateGame(game);
    }

    @Delete()
    removeGame(@Body('id') id: number) {
        return this.gameService.deleteGame(id);
    }
    
}


