
import { Module } from "@nestjs/common";
import { TableController as TournamentController } from "../presenters/http/table.controller";
import TableRepository from "./ports/table.repository";
import { TableService } from "./table.service";
import { Table, TableSchema } from "../domain/table";
import { MongooseModule } from "@nestjs/mongoose";
import { MockTableRepository } from "../infrastructure/persistence/mock/table.repository";
import { GameModule } from "../../game/application/game.module";



@Module({
  imports: [
    MongooseModule.forFeature([{ name: Table.name, schema: TableSchema }]),
    GameModule
  ],
  controllers: [TournamentController],
  providers: [TableService, {
    provide: TableRepository,
    useClass: MockTableRepository
  }],
  exports: [TableService]
})
export class TableModule { }
