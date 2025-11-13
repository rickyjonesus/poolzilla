import { Injectable } from "@nestjs/common";
import { Player } from "../domain/player";
import PlayerRepository from "./ports/player.repository"
import { MockPlayerRepository } from "../infastructure/persistence/mock/player.repository";

@Injectable()
export class PlayerService{
    constructor(private readonly playerRepository: MockPlayerRepository) {}

    async getPlayers(): Promise<Player[]> {
        return this.playerRepository.findAll();
    }
}