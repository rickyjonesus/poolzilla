
import { Module } from "@nestjs/common";
import { InMemoryGameRepository } from "../infrastructure/persistence/mock/gameInMemory.repository";
import { GameController } from "../presenters/http/game.controller";
import { GameService } from "./game.service";
import GameRepository from "./ports/game.repository";
import { MongoGameRepository } from "../infrastructure/gameMongo.repository";



@Module({
  controllers: [GameController],
  providers: [GameService, {
    provide: GameRepository,
    useClass: MongoGameRepository
  }],
  exports: [GameService]
})
export class GameModule { }
