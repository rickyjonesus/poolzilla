import type { Player } from "../../domain/player";

export default abstract class PlayerRepository {
    abstract findById(id: number): Player | PromiseLike<Player>;

    abstract delete(id: number): void | PromiseLike<void>;

    abstract update(player: Player): Player | PromiseLike<Player>;

    abstract create(player: Player): Player | PromiseLike<Player>;

    abstract findAll(): Promise<Player[]>;
}
 