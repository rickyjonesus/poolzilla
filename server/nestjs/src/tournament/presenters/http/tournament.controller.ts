/** biome-ignore-all lint/style/useImportType: NestJS doesn't like import type */
import { Controller, Post } from '@nestjs/common';
import { TournamentService } from '../../application/tournament.service';
import { Tournament } from '../../domain/tournament';


@Controller('tournament')
export class TournamentController {

    constructor(private readonly tournamentService: TournamentService) { }

    @Post("BuildTournament")
    async buildTournament(): Promise<Tournament[]> {
        return this.tournamentService.buildTournament();
    }



}
