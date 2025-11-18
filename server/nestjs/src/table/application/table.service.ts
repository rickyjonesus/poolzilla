import { Injectable, Post } from "@nestjs/common";
import type { Table } from "../domain/table";
import GameRepository from "./ports/table.repository";
import PlayerRepository from "../../player/application/ports/player.repository";
import TableRepository from "./ports/table.repository";

@Injectable()
export class TableService{
    constructor(
        private readonly tableRepository: TableRepository
    ) {}

    async getTables(): Promise<Table[]> {
        return this.tableRepository.findAll();
    }
}
