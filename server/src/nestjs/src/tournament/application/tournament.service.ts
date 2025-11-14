import { Injectable } from "@nestjs/common";
import type { Game } from "../domain/tournament";
import GameRepository from "./ports/tournament.repository";

@Injectable()
export class GameService{
    constructor(private readonly gameRepository: GameRepository) {}

    async getGames(): Promise<Game[]> {
        return this.gameRepository.findAll();
    }
}