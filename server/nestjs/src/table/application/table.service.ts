import { Injectable } from "@nestjs/common";
import { Table } from "../domain/table";
import TableRepository from "./ports/table.repository";

@Injectable()
export class TableService {


    constructor(
        private readonly tableRepository: TableRepository
    ) { }

    async reserveTable(_location: string, _tableId: string, _playerEmail: string) {
        throw new Error('Method not implemented.');
    }

    async getTables(): Promise<Table[]> {
        return this.tableRepository.findAll();
    }

    async DeleteTable(locationId: string, tableId: string) {
        return this.tableRepository.delete(locationId, tableId);
    }

    async registerTable(locationId: string, tableId: string) {
        const table = new Table({ location: { id: locationId }, name: tableId });
        return this.tableRepository.create(table);
    }

}
