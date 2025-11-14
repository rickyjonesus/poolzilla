import { Injectable } from '@nestjs/common';
import type { Player } from '../../../domain/player';
import PlayerRepository from '../../../application/ports/player.repository';

@Injectable()
export class MockPlayerRepository extends PlayerRepository {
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
    return MockPlayerRepository.players;
  }

  async findById(id: number): Promise<Player | undefined> {
    return MockPlayerRepository.players.find(player => player.id === id);
  }

  async create(player: Player): Promise<Player> {
    MockPlayerRepository.players.push(player);
    return player;
  }

  async update(player: Player): Promise<Player> {
    const index = MockPlayerRepository.players.findIndex(p => p.id === player.id);
    if (index !== -1) {
      MockPlayerRepository.players[index] = player;
    }
    return player;
  }

  async delete(id: number): Promise<void> {
    MockPlayerRepository.players = MockPlayerRepository.players.filter(player => player.id !== id);
  }
}
