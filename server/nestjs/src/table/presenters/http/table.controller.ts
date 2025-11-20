/** biome-ignore-all lint/style/useImportType: NestJS doesn't like import type */
import { Body, Controller, Post } from '@nestjs/common';
import { TableService } from '../../application/table.service';
import { Table } from '../../domain/table';
import { ReserveTableRequestModel } from './models/reserveTable.request-model';


@Controller('table')
export class TableController {

    constructor(
        private readonly tableService: TableService
    ) { }

    @Post("getTables")
    async getTables(): Promise<Table[]> {
        return this.tableService.getTables();
    }

    @Post("reserveTable")
    reserveTable(@Body() tableReserveRequest: ReserveTableRequestModel) {
        return this.tableService.reserveTable(tableReserveRequest.locationName, tableReserveRequest.tableName, tableReserveRequest.playerEmail);
    }

}
