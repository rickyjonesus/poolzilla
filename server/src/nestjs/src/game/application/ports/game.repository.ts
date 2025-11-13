import type { Game } from "../../domain/game";


export default abstract class GameRepository {
    abstract findAll(): Promise<Game[]>;
}
 