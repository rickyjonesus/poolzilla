import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Game } from '../models/game.model';

@Injectable({
    providedIn: 'root'
})
export class GameService {
    private mockGames: Game[] = [
        {
            id: '1',
            date: '2026-01-05',
            players: [
                { id: 'u1', name: 'Ricky Jones', wins: 15, losses: 5 },
                { id: 'u2', name: 'John Doe', wins: 8, losses: 12 }
            ],
            winnerId: 'u1'
        },
        {
            id: '2',
            date: '2026-01-06',
            players: [
                { id: 'u1', name: 'Ricky Jones', wins: 15, losses: 5 },
                { id: 'u3', name: 'Jane Smith', wins: 22, losses: 3 }
            ],
            winnerId: 'u3'
        },
        {
            id: '3',
            date: '2026-01-07',
            players: [
                { id: 'u1', name: 'Ricky Jones', wins: 15, losses: 5 },
                { id: 'u2', name: 'John Doe', wins: 8, losses: 12 },
                { id: 'u4', name: 'Mike Miller', wins: 10, losses: 10 }
            ],
            winnerId: 'u1'
        }
    ];

    getGames(): Observable<Game[]> {
        return of(this.mockGames);
    }
}
