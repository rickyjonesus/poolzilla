import { Injectable } from "@nestjs/common";
import type { Tournament } from "../domain/tournament";
import GameRepository from "./ports/tournament.repository";
import TournamentRepository from "./ports/tournament.repository";

@Injectable()
export class TournamentService {
    constructor(private readonly gameRepository: GameRepository,
        private readonly tournamentRepository: TournamentRepository
    ) { }

    async getTournaments(): Promise<Tournament[]> {
        return this.tournamentRepository.findAll();
    }

    async buildTournament(): Promise<Tournament[]> {
        const games = await this.gameRepository.findAll();
        //const _players = await this.playerRepository.findAll();
        // Logic to build the tournament structure from the games
        return games; // Return the structured tournament   
    }
}