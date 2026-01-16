import type { Player } from "../../domain/player";

export default abstract class PlayerRepository {
    abstract findById(id: string): Player | PromiseLike<Player>;

    abstract delete(id: string): void | PromiseLike<void>;

    abstract update(player: Player): Player | PromiseLike<Player>;

    abstract create(player: { firstName: string, lastName: string, email: string, location?: { city: string, lat: number, lng: number } }): Player | PromiseLike<Player>;

    abstract findAll(): Promise<Player[]>;
}
