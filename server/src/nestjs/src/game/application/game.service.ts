import { Injectable } from "@nestjs/common";
import type { Game } from "../domain/game";
import GameRepository from "./ports/game.repository";

@Injectable()
export class GameService{
    constructor(private readonly gameRepository: GameRepository) {}

    async getGames(): Promise<Game[]> {
        return this.gameRepository.findAll();
    }

    async addGame(game: Game): Promise<Game> {
        return this.gameRepository.create(game);
    }

    
}