
import { Module } from "@nestjs/common";
import { MockGameRepository } from "../infrastructure/persistence/mock/tournament.repository";
import { GameController } from "../presenters/http/tournament.controller";
import { GameService } from "./tournament.service";
import GameRepository from "./ports/tournament.repository";



@Module({
  controllers: [GameController],
  providers: [GameService, {
    provide: GameRepository,
    useClass: MockGameRepository
  }],
  exports: [GameService]
})
export class GameModule { }
