
import { Module } from "@nestjs/common";
import { GameController as TournamentController } from "../presenters/http/tournament.controller";
import TournamentRepository from "./ports/tournament.repository";
import { TournamentService } from "./tournament.service";
import { Tournament, TournamentSchema } from "../domain/tournament";
import { MongooseModule } from "@nestjs/mongoose";
import { MockTournamnetRepository } from "../infrastructure/persistence/mock/tournament.repository";



@Module({
  imports: [MongooseModule.forFeature([{ name: Tournament.name, schema: TournamentSchema }])],
  controllers: [TournamentController],
  providers: [TournamentService, {
    provide: TournamentRepository,
    useClass: MockTournamnetRepository
  }],
  exports: [TournamentService]
})
export class GameModule { }
