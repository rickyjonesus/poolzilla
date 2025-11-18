import type { Game } from "../../domain/game";


export default abstract class GameRepository {
    abstract findAll(limit: number, offset: number): Promise<Game[]>;

    abstract create(game: Game): Promise<Game>;

    abstract update(game: Game): Promise<Game>;
    abstract delete(id: number): Promise<void>;

    abstract findById(id: number): Promise<Game | undefined>;
}
 