import { Injectable } from "@nestjs/common";
import { Player } from "../domain/player";
import PlayerRepository from "./ports/player.repository"

@Injectable()
export class PlayerService {
    constructor(private readonly playerRepository: PlayerRepository) { }

    async getPlayers(): Promise<Player[]> {
        return this.playerRepository.findAll();
    }

    async createPlayer(newPlayer: { firstName: string, lastName: string, email: string }): Promise<Player> {


        return this.playerRepository.create(newPlayer);
    }

    async updatePlayer(player: Player): Promise<Player> {
        return this.playerRepository.update(player);
    }

    async deletePlayer(playerToDelete: Player): Promise<void> {
        return this.playerRepository.delete(playerToDelete.id);
    }

    async getPlayerById(playerToDelete: string): Promise<Player | undefined> {
        return this.playerRepository.findById(playerToDelete);
    }
}