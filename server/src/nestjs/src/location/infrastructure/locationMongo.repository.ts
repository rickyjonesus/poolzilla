import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { EventBus } from "@nestjs/cqrs";
import { LocationCreatedEvent } from "../domain/events/location-created.event";
import LocationRepository from "../application/ports/location.repository";
import { Location } from "../domain/location";


@Injectable()
export class MongoLocationRepository extends LocationRepository {

  constructor(
    @InjectModel(Location.name) private readonly locationModel: Model<Location>,
  private readonly eventBus: EventBus) {
    super();
  }


  async findAll(): Promise<Location[]> {
    return this.locationModel.find().exec();
  }

  async findById(id: number): Promise<Location | undefined> {
    return this.locationModel.findById(id).exec();
  }

  async create(location: Location): Promise<Location> {
    await this.locationModel.create(location);
    this.eventBus.publish(new LocationCreatedEvent(location.id));
    return location;
  }

  async update(player: Location): Promise<Location> {
    this.locationModel.findByIdAndUpdate(player.id, player).exec();
    return player;
  }

  async delete(id: number): Promise<void> {
    await this.locationModel.findByIdAndDelete(id).exec();
  }
}
