import { Injectable } from "@nestjs/common";
import { Player } from "../domain/player";
import PlayerRepository from "./ports/player.repository"
import { MockPlayerRepository } from "../infastructure/persistence/mock/player.repository";

@Injectable()
export class PlayerService{
    constructor(private readonly playerRepository: PlayerRepository) {}

    async getPlayers(): Promise<Player[]> {
        return this.playerRepository.findAll();
    }

    async createPlayer(player: Player): Promise<Player> {
        return this.playerRepository.create(player);
    }

    async updatePlayer(player: Player): Promise<Player> {
        return this.playerRepository.update(player);
    }

    async deletePlayer(id: number): Promise<void> {
        return this.playerRepository.delete(id);
    }

    async getPlayerById(id: number): Promise<Player | undefined> {
        return this.playerRepository.findById(id);
    }   
}