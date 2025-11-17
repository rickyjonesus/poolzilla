import { CommandHandler, EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { GameCreatedEvent } from "../../domain/events/game-created.event";
import { Logger } from "@nestjs/common";

@EventsHandler(GameCreatedEvent)
export class GameCreatedEventHandler implements IEventHandler<GameCreatedEvent> {

    private readonly logger = new Logger(GameCreatedEventHandler.name);
    handle(event: GameCreatedEvent) {
        this.logger.log(`Game created with ID: ${event}`);
    }
}