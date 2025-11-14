import { Injectable } from "@nestjs/common";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Player } from "../../player/domain/player";
import { MockPlayerRepository } from "../../player/infastructure/persistence/mock/player.repository";
import GameRepository from "../application/ports/game.repository";
import { Game, GameSchema } from "../domain/game";

  
  
  @Injectable()
  export class MongoGameRepository extends GameRepository {
  
    constructor(@InjectConnection() private connection: Connection){
        super();
    }
  
    private games: Game[] = [{
      id: 1,
      players: MockPlayerRepository.players,
      nextGame: new Game,
      winner: new Player
    }, {
      id: 2,
      players: MockPlayerRepository.players,
      nextGame: new Game,
      winner: new Player
    }];
  
    async findAll(): Promise<Game[]> {
      return this.games;
    }
  
    async findById(id: number): Promise<Game | undefined> {
      return this.games.find(player => player.id === id);
    }
  
    async create(player: Game): Promise<Game> {
        this.connection.createCollection('games');
        const gameModel = this.connection.model('Game', GameSchema);
        const createdGame = new gameModel(player);
        await createdGame.save();
      this.games.push(player);
      return player;
    }
  
    async update(player: Game): Promise<Game> {
      const index = this.games.findIndex(p => p.id === player.id);
      if (index !== -1) {
        this.games[index] = player;
      }
      return player;
    }
  
    async delete(id: number): Promise<void> {
      this.games = this.games.filter(player => player.id !== id);
    }
  }
  