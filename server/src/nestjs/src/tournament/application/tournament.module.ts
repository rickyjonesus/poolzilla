
import { Module } from "@nestjs/common";
import { MockGameRepository as TournamentGameRepository } from "../infrastructure/persistence/mock/tournament.repository";
import { GameController as TournamentController } from "../presenters/http/tournament.controller";
import TournamentRepository from "./ports/tournament.repository";
import { TournamentService } from "./tournament.service";
import { Mongoose } from "mongoose";
import { Tournament, TournamentSchema } from "../domain/tournament";
import { MongooseModule } from "@nestjs/mongoose";



@Module({
  imports: [MongooseModule.forFeature([{ name: Tournament.name, schema: TournamentSchema }])],
  controllers: [TournamentController],
  providers: [TournamentService, {
    provide: TournamentRepository,
    useClass: TournamentGameRepository
  }],
  exports: [TournamentService]
})
export class GameModule { }
