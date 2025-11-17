import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlayerModule } from './player/application/player.module';
import { GameModule } from './game/application/game.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose/dist/mongoose.module';
import { Player, PlayerSchema } from './player/domain/player';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [PlayerModule, GameModule,MongooseModule.forRoot('mongodb://localhost:27017/poolzilla'),
    CqrsModule.forRoot(),
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
