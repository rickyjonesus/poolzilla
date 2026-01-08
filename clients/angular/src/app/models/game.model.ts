export interface Location {
    city: string;
    lat: number;
    lng: number;
}

export interface Player {
    id: string;
    name: string;
    email?: string;
    wins: number;
    losses: number;
    location?: Location;
}

export interface Game {
    id: string;
    date: string;
    players: Player[];
    winnerId: string;
}
