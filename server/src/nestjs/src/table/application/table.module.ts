
import { Module } from "@nestjs/common";
import { TableController as TournamentController } from "../presenters/http/table.controller";
import TableRepository from "./ports/table.repository";
import { TableService } from "./table.service";
import { Table, TournamentSchema } from "../domain/table";
import { MongooseModule } from "@nestjs/mongoose";
import { MockTableRepository } from "../infrastructure/persistence/mock/table.repository";



@Module({
  imports: [MongooseModule.forFeature([{ name: Table.name, schema: TournamentSchema }])],
  controllers: [TournamentController],
  providers: [TableService, {
    provide: TableRepository,
    useClass: MockTableRepository
  }],
  exports: [TableService]
})
export class TableModule { }
