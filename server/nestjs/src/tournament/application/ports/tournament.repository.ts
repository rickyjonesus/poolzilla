import { Tournament } from "../../domain/tournament";

export default abstract class TournamentRepository {
    abstract findAll(): Promise<Tournament[]>;
}
 