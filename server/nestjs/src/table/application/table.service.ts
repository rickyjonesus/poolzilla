import { Injectable, Post } from "@nestjs/common";
import type { Table } from "../domain/table";
import GameRepository from "./ports/table.repository";
import PlayerRepository from "../../player/application/ports/player.repository";
import TableRepository from "./ports/table.repository";
import { ReserveTableRequestModel } from "../presenters/http/models/reserveTable.request-model";

@Injectable()
export class TableService {

    constructor(
        private readonly tableRepository: TableRepository
    ) { }

    async reserveTable(location: string, tableName: string, playerEmail: string) {
        throw new Error('Method not implemented.');
    }

    async getTables(): Promise<Table[]> {
        return this.tableRepository.findAll();
    }
}
