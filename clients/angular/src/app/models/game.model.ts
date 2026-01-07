export interface Player {
    id: string;
    name: string;
    email?: string;
    wins: number;
    losses: number;
}

export interface Game {
    id: string;
    date: string;
    players: Player[];
    winnerId: string;
}
