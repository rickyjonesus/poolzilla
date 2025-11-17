/** biome-ignore-all lint/style/useImportType: NestJS doesn't like import type */
import { Controller, Post } from '@nestjs/common';
import { TournamentService } from '../../application/tournament.service';
import { Game } from '../../domain/tournament';

@Controller('game')
export class GameController {

    constructor(private readonly gameService: TournamentService) {}

@Post("BuildTournament")
async buildTournament(): Promise<Game[]> {
    return this.gameService.buildTournament();
}


    
}
