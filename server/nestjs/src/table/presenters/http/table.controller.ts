/** biome-ignore-all lint/style/useImportType: NestJS doesn't like import type */
import { Body, Controller, Delete, Param, Post } from '@nestjs/common';
import { TableService } from '../../application/table.service';
import { Table } from '../../domain/table';
import { ReserveTableRequestModel } from './models/reserveTable.request-model';
import { RegisterTableRequestModel } from './models/registerTable.request-model';


@Controller('table')
export class TableController {

    constructor(
        private readonly tableService: TableService
    ) { }

    @Post("getTables")
    async getTables(): Promise<Table[]> {
        return this.tableService.getTables();
    }

    @Post("registerTable")
    registerTable(@Body() tableRegisterRequest: RegisterTableRequestModel) {
        return this.tableService.registerTable(tableRegisterRequest.locationName, tableRegisterRequest.tableName);
    }

    @Delete()
    async deleteTable(@Param() tableId: string, @Param() locationId: string) {
        return this.tableService.DeleteTable(locationId, tableId);
    }

    @Post("reserveTable")
    reserveTable(@Body() tableReserveRequest: ReserveTableRequestModel) {
        return this.tableService.reserveTable(tableReserveRequest.locationName, tableReserveRequest.tableName, tableReserveRequest.playerEmail);
    }

}
