import { Injectable, Post } from "@nestjs/common";
import type { Game } from "../domain/tournament";
import GameRepository from "./ports/tournament.repository";
import PlayerRepository from "../../player/application/ports/player.repository";
import TournamentRepository from "./ports/tournament.repository";

@Injectable()
export class TournamentService{
    constructor(private readonly gameRepository: GameRepository,
        private readonly playerRepository: PlayerRepository,
        private readonly tournamentRepository: TournamentRepository
    ) {}

    async getGames(): Promise<Game[]> {
        return this.gameRepository.findAll();
    }


async buildTournament(): Promise<Game[]> {
    const games = await this.gameRepository.findAll();
    // Logic to build the tournament structure from the games
    return games; // Return the structured tournament   
}}