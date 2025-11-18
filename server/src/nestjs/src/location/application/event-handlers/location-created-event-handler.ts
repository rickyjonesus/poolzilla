import { CommandHandler, EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { LocationCreatedEvent } from "../../domain/events/location-created.event";
import { Logger } from "@nestjs/common";

@EventsHandler(LocationCreatedEvent)
export class LocationCreatedEventHandler implements IEventHandler<LocationCreatedEvent> {

    private readonly logger = new Logger(LocationCreatedEventHandler.name);
    handle(event: LocationCreatedEvent) {
        this.logger.log(`Location created with ID: ${event}`);
    }
}