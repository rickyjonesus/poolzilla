import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlayerModule } from './player/application/player.module';
import { GameModule } from './game/application/game.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose/dist/mongoose.module';
import { CqrsModule } from '@nestjs/cqrs';
import { LocationModule } from './location/application/location.module';
import { TableModule } from './table/application/table.module';
import { TournamentModule } from './tournament/application/tournament.module';

@Module({
  imports: [PlayerModule, GameModule, LocationModule, TableModule, TournamentModule, MongooseModule.forRoot('mongodb://localhost:27017'),
    CqrsModule.forRoot(),
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
