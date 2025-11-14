import type { Player } from "../../player/domain/player";

export class Game{


    id: number;
    nextGame: Game | null;
    players: Player[];
    winner: Player | null;


}