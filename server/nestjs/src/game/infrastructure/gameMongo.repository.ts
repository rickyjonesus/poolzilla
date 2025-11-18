import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import GameRepository from "../application/ports/game.repository";
import { Game } from "../domain/game";
import { EventBus } from "@nestjs/cqrs";
import { GameCreatedEvent } from "../domain/events/game-created.event";



@Injectable()
export class MongoGameRepository extends GameRepository {

  constructor(
    @InjectModel(Game.name) private readonly gameModel: Model<Game>,
  private readonly eventBus: EventBus) {
    super();
  }


  async findAll(limit: number, offset: number): Promise<Game[]> {
    return this.gameModel.find().skip(offset).limit(limit).exec();
  }

  async findById(id: number): Promise<Game | undefined> {
    return this.gameModel.findById(id).exec();
  }

  async create(game: Game): Promise<Game> {
    await this.gameModel.create(game);
    this.eventBus.publish(new GameCreatedEvent(game.id));
    return game;
  }

  async update(player: Game): Promise<Game> {
    this.gameModel.findByIdAndUpdate(player.id, player).exec();
    return player;
  }

  async delete(id: number): Promise<void> {
    await this.gameModel.findByIdAndDelete(id).exec();
  }
}
