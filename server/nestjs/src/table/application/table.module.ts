
import { Module } from "@nestjs/common";
import { TableController as TournamentController } from "../presenters/http/table.controller";
import TableRepository from "./ports/table.repository";
import { TableService } from "./table.service";
import * as tableRepository from "../infrastructure/persistence/mock/table.repository";
import { GameModule } from "../../game/application/game.module";



@Module({
  imports: [
    //MongooseModule.forFeature([{ name: Table.name, schema: TableSchema }]),
    GameModule
  ],
  controllers: [TournamentController],
  providers: [TableService, {
    provide: TableRepository,
    useClass: tableRepository.MockTableRepository
  }],
  exports: [TableService]
})
export class TableModule { }
