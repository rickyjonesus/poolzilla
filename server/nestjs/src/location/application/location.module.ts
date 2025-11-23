
import { Module } from "@nestjs/common";
import { LocationController } from "../presenters/http/location.controller";
import { LocationService } from "./location.service";
import { MongoLocationRepository } from "../infrastructure/locationMongo.repository";
import { createLocationCommandHandler } from "./commands/create-location.command-handler";
import { LocationCreatedEventHandler } from "./event-handlers/location-created-event-handler";
import LocationRepository from "./ports/location.repository";
import { MongooseModule } from "@nestjs/mongoose";
import { LocationSchema } from "../domain/location";
import { Location } from "../domain/location";



@Module({
  imports: [MongooseModule.forFeature([{ name: Location.name, schema: LocationSchema }])],
  controllers: [LocationController],
  providers: [LocationService,
    createLocationCommandHandler,
    LocationCreatedEventHandler,
    {
      provide: LocationRepository,
      useClass: MongoLocationRepository
    }],
  exports: [LocationService]
})
export class LocationModule { }
