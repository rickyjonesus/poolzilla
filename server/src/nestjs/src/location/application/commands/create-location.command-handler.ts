import { ICommandHandler } from "@nestjs/cqrs";
import LocationRepository from "../ports/location.repository";
import { CreateLocationCommand } from "./create-location.command";

export class createLocationCommandHandler implements ICommandHandler<CreateLocationCommand> {
    constructor(private readonly locationRepository: LocationRepository ) {}
    async execute(command: CreateLocationCommand): Promise<any>{
        return await this.locationRepository.create(command.locationToCreate);
    }


}