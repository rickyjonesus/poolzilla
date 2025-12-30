import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlayerModule } from './player/application/player.module';
import { GameModule } from './game/application/game.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose/dist/mongoose.module';
import { CqrsModule } from '@nestjs/cqrs';
import { LocationModule } from './location/application/location.module';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './infrastructure/health.controller';

@Module({
  imports: [PlayerModule, GameModule, LocationModule, MongooseModule.forRoot('mongodb://localhost:27017'),
    CqrsModule.forRoot(),
    ConfigModule.forRoot({
      envFilePath: [`.env.${process.env.NODE_ENV}`, '.env'],
      isGlobal: true, // Makes the ConfigService available everywhere
    })
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule { }
