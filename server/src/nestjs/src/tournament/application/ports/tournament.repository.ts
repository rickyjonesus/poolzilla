import type { Game } from "../../domain/tournament";


export default abstract class TournamentRepository {
    abstract findAll(): Promise<Game[]>;
}
 