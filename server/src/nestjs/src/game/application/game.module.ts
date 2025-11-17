
import { Module } from "@nestjs/common";
import { GameController } from "../presenters/http/game.controller";
import { GameService } from "./game.service";
import GameRepository from "./ports/game.repository";
import { MongoGameRepository } from "../infrastructure/gameMongo.repository";
import { createGameCommandHandler } from "./commands/create-game.command-handler";
import { GameCreatedEventHandler } from "./event-handlers/game-created-event-handler";
import { MongooseModule } from "@nestjs/mongoose";
import { Game, GameSchema } from "../domain/game";



@Module({
  imports: [MongooseModule.forFeature([{ name: Game.name, schema: GameSchema }])],
  controllers: [GameController],
  providers: [GameService, 
    createGameCommandHandler,
    GameCreatedEventHandler,
    {
    provide: GameRepository,
    useClass: MongoGameRepository
  }],
  exports: [GameService]
})
export class GameModule { }
