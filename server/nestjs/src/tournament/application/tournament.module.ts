
import { Module } from "@nestjs/common";
import TournamentRepository from "./ports/tournament.repository";
import { TournamentService } from "./tournament.service";
import { Tournament, TournamentSchema } from "../domain/tournament";
import { MongooseModule } from "@nestjs/mongoose";
import { MockTournamnetRepository } from "../infrastructure/persistence/mock/tournament.repository";
import { TournamentController } from "../presenters/http/tournament.controller";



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
