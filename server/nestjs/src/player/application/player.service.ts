import { Injectable } from "@nestjs/common";
import { Player } from "../domain/player";
import PlayerRepository from "./ports/player.repository"

@Injectable()
export class PlayerService {
    constructor(private readonly playerRepository: PlayerRepository) { }

    async getPlayers(): Promise<Player[]> {
        return this.playerRepository.findAll();
    }

    async getNearbyPlayers(lat: number, lng: number): Promise<(Player & { distance: number })[]> {
        const players = await this.playerRepository.findAll();
        return players
            .filter(p => !!p.location)
            .map(p => {
                // We know location exists because of the filter above
                const loc = p.location!;
                const distance = this.calculateDistance(lat, lng, loc.lat, loc.lng);
                return { ...p, distance };
            })
            .sort((a, b) => a.distance - b.distance);
    }

    private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
        const R = 6371; // Radius of the earth in km
        const dLat = this.deg2rad(lat2 - lat1);
        const dLon = this.deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c; // Distance in km
        return Math.round(d * 10) / 10;
    }

    private deg2rad(deg: number): number {
        return deg * (Math.PI / 180);
    }

    async createPlayer(newPlayer: { firstName: string, lastName: string, email: string, location?: { city: string, lat: number, lng: number } }): Promise<Player> {


        return this.playerRepository.create(newPlayer);
    }

    async updatePlayer(player: Player): Promise<Player> {

        return this.playerRepository.update(player);
    }

    async deletePlayer(playerToDeleteId: string): Promise<void> {
        return this.playerRepository.delete(playerToDeleteId);
    }

    async getPlayerById(playerToDeleteId: string): Promise<Player | undefined> {
        return this.playerRepository.findById(playerToDeleteId);
    }
}