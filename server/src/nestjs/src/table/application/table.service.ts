import { Injectable, Post } from "@nestjs/common";
import type { Table } from "../domain/table";
import GameRepository from "./ports/table.repository";
import PlayerRepository from "../../player/application/ports/player.repository";
import TableRepository from "./ports/table.repository";

@Injectable()
export class TableService{
    constructor(private readonly gameRepository: GameRepository,
        private readonly playerRepository: PlayerRepository,
        private readonly tournamentRepository: TableRepository
    ) {}

    async getTournaments(): Promise<Table[]> {
        return this.tournamentRepository.findAll();
    }


async buildTournament(): Promise<Table[]> {
    const games = await this.gameRepository.findAll();
    const players = await this.playerRepository.findAll();
    // Logic to build the tournament structure from the games
    return games; // Return the structured tournament   
}}