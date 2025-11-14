import { Injectable } from '@nestjs/common';
import type { Player } from '../../../domain/player';
import PlayerRepository from '../../../application/ports/player.repository';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class MongoPlayerRepository extends PlayerRepository {
  constructor(@InjectConnection() private connection: Connection) {
    super();
  }

  public static players: Player[] = [{
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
  }, {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
  }];

  async findAll(): Promise<Player[]> {
    return MongoPlayerRepository.players;
  }

  async findById(id: number): Promise<Player | undefined> {
    return MongoPlayerRepository.players.find(player => player.id === id);
  }

  async create(player: Player): Promise<Player> {
    this.connection.createCollection('players');
    this.connection.collection('players').insertOne(player);
    return player;
  }

  async update(player: Player): Promise<Player> {
    const index = MongoPlayerRepository.players.findIndex(p => p.id === player.id);
    if (index !== -1) {
      MongoPlayerRepository.players[index] = player;
    }
    return player;
  }

  async delete(id: number): Promise<void> {
    MongoPlayerRepository.players = MongoPlayerRepository.players.filter(player => player.id !== id);
  }
}
