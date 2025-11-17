import { Injectable } from '@nestjs/common';
import { Player } from '../../../domain/player';
import PlayerRepository from '../../../application/ports/player.repository';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';

@Injectable()
export class MongoPlayerRepository extends PlayerRepository {
  constructor(
    @InjectConnection() private connection: Connection,
    @InjectModel(Player.name) private readonly playerModel: Model<Player>) 
 {
    super();
  }

  async findAll(): Promise<Player[]> {
    return this.playerModel.find().exec();
  }

  async findById(id: number): Promise<Player | undefined> {
    return this.connection.collection('players').findOne({ id }) as unknown as Player;
  }

  async create(player: Player): Promise<Player> {
    await this.playerModel.create(player);
    return player;
  }

  async update(player: Player): Promise<Player> {
    this.playerModel.findByIdAndUpdate(player.id, player).exec();
    return player;
  }

  async delete(id: number): Promise<void> {
    this.playerModel.findByIdAndDelete(id).exec();
  }
}
