import type { Game } from "../../domain/tournament";


export default abstract class GameRepository {
    abstract findAll(): Promise<Game[]>;
}
 