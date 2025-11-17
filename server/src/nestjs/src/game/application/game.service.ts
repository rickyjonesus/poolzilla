import { Injectable } from "@nestjs/common";
import type { Game } from "../domain/game";
import GameRepository from "./ports/game.repository";

@Injectable()
export class GameService{
    async getGameById(id: number):Promise<Game | undefined> {
        return this.gameRepository.findById(id);
    }
    constructor(private readonly gameRepository: GameRepository) {}

    async getGames(): Promise<Game[]> {
        return this.gameRepository.findAll();
    }

    verifyGame(game: Game): void {
        if(game.players.length < 2) {
            throw new Error('A game must have at least 2 players');
        }
    }
    async addGame(game: Game): Promise<Game> {
        this.verifyGame(game);

        return this.gameRepository.create(game);
    }

    public async updateGame(game: Game): Promise<Game> {
        this.verifyGame(game);
        return this.gameRepository.update(game);
    }

    async deleteGame(id: number): Promise<void> {
        await this.gameRepository.delete(id);
    }   

    
}