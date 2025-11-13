import type { Player } from "../../domain/player";

export default abstract class PlayerRepository {
    abstract findAll(): Promise<Player[]>;
}
 