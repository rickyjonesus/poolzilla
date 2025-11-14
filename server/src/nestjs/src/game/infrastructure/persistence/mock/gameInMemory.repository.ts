import { Game } from '../../../domain/game';
import { Injectable } from '@nestjs/common';
import { MockPlayerRepository } from '../../../../player/infastructure/persistence/mock/player.repository';
import GameRepository from '../../../application/ports/game.repository';
import { Player } from '../../../../player/domain/player';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';


@Injectable()
export class InMemoryGameRepository extends GameRepository {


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
