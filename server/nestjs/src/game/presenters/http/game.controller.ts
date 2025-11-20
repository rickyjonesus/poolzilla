import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { GameService } from '../../application/game.service';
import { Game } from '../../domain/game';
import { PaginationRequestModel } from '../../../shared/pagination.request-model';
import { ReserveTableRequestModel } from '../../../table/presenters/http/models/reserveTable.request-model';

@Controller('game')
export class GameController {

    constructor(private readonly gameService: GameService) { }

    @Get()
    getGames(@Param() pagination: PaginationRequestModel) {
        return this.gameService.getGames(pagination.limit, pagination.offset);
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
