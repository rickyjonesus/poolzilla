/** biome-ignore-all lint/style/useImportType: NestJS doesn't like import type */
import { Controller, Post } from '@nestjs/common';
import { TableService } from '../../application/table.service';
import { Table } from '../../domain/table';


@Controller('game')
export class TableController {

    constructor(private readonly tournamentService: TableService) { }

    @Post("BuildTournament")
    async buildTournament(): Promise<Table[]> {
        return this.tournamentService.buildTournament();
    }



}
