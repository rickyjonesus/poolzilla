
import { Module } from "@nestjs/common";
import { MockGameRepository } from "../infrastructure/persistence/mock/game.repository";
import { GameController } from "../presenters/http/game.controller";
import { GameService } from "./game.service";
import GameRepository from "./ports/game.repository";



@Module({
  controllers: [GameController],
  providers: [GameService, {
    provide: GameRepository,
    useClass: MockGameRepository
  }],
  exports: [GameService]
})
export class GameModule { }
