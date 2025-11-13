import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlayerModule } from './player/application/player.module';
import { GameModule } from './game/application/game.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [PlayerModule, GameModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
