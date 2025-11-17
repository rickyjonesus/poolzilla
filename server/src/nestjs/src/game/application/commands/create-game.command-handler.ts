import { ICommandHandler } from "@nestjs/cqrs";
import GameRepository from "../ports/game.repository";
import { CreateGameCommand } from "./create-game.command";

export class createGameCommandHandler implements ICommandHandler<CreateGameCommand> {
    constructor(private readonly gameRepository: GameRepository ) {}
    async execute(command: CreateGameCommand): Promise<any>{
        return await this.gameRepository.create(command.gameToCreate);
    }


}