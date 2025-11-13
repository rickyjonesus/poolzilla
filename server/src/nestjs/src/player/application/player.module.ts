import { MockPlayerRepository } from '../infastructure/persistence/mock/player.repository';
import { Module } from '@nestjs/common';
import { PlayerController } from '../presenters/http/player.controller';
import PlayerRepository from './ports/player.repository';
import { PlayerService } from './player.service';



@Module({
  controllers: [PlayerController],
  providers: [PlayerService, MockPlayerRepository],
  exports: [PlayerService]
})
export class PlayerModule { }
