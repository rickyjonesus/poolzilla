import { Injectable } from '@nestjs/common';
import { Player } from '../../../domain/player';
import PlayerRepository from '../../../application/ports/player.repository';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class MongoPlayerRepository extends PlayerRepository {
  constructor(
    @InjectModel(Player.name) private readonly playerModel: Model<Player>) {
    super();
  }

  async findAll(): Promise<Player[]> {
    return this.playerModel.find().exec();
  }

  async findById(id: string): Promise<Player | undefined> {
    return this.playerModel.findById(id).exec();
  }
  async create(player: { firstName: string, lastName: string, email: string, location?: { city: string, lat: number, lng: number } }): Promise<Player> {
    const returnPlayer = await this.playerModel.create({
      firstName: player.firstName,
      lastName: player.lastName,
      email: player.email,
      location: player.location
    });
    return returnPlayer;
  }

  async update(player: Player): Promise<Player> {
    this.playerModel.findByIdAndUpdate(player.id, player).exec();
    return player;
  }

  async delete(id: string): Promise<void> {
    await this.playerModel.findByIdAndDelete(id).exec();
  }
}
