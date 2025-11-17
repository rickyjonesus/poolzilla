import { Game } from "../../domain/game";

export class CreateGameCommand {
  constructor(public readonly gameToCreate: Game) {}
}
