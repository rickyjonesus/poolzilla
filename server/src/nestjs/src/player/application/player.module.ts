import { MockPlayerRepository } from '../infastructure/persistence/mock/player.repository';
import { Module } from '@nestjs/common';
import { PlayerController } from '../presenters/http/player.controller';
import PlayerRepository from './ports/player.repository';
import { PlayerService } from './player.service';
import { MongoPlayerRepository } from '../infastructure/persistence/mock/player.mongo.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { Player, PlayerSchema } from '../domain/player';



@Module({
  imports: [MongooseModule.forFeature([{ name: Player.name, schema: PlayerSchema }])],
  controllers: [PlayerController],
  providers: [PlayerService, {  provide: PlayerRepository, useClass: MongoPlayerRepository }],
  exports: [PlayerService]
})
export class PlayerModule { }
