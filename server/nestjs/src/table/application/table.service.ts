import { Injectable } from "@nestjs/common";
import type { Table } from "../domain/table";
import TableRepository from "./ports/table.repository";

@Injectable()
export class TableService {

    constructor(
        private readonly tableRepository: TableRepository
    ) { }

    async reserveTable(_location: string, _tableName: string, _playerEmail: string) {
        throw new Error('Method not implemented.');
    }

    async getTables(): Promise<Table[]> {
        return this.tableRepository.findAll();
    }
}
