import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Player } from '../models/game.model';

@Injectable({
    providedIn: 'root'
})
export class PlayerService {
    private playersSubject = new BehaviorSubject<Player[]>([
        { id: 'u1', name: 'Ricky Jones', email: 'ricky@example.com', wins: 15, losses: 5 },
        { id: 'u2', name: 'John Doe', email: 'john@example.com', wins: 8, losses: 12 },
        { id: 'u3', name: 'Jane Smith', email: 'jane@example.com', wins: 22, losses: 3 },
        { id: 'u4', name: 'Mike Miller', email: 'mike@example.com', wins: 10, losses: 10 }
    ]);

    getPlayers(): Observable<Player[]> {
        return this.playersSubject.asObservable();
    }

    getPlayerById(id: string): Player | undefined {
        return this.playersSubject.value.find(p => p.id === id);
    }

    updatePlayer(updatedPlayer: Player): void {
        const players = this.playersSubject.value.map(p =>
            p.id === updatedPlayer.id ? updatedPlayer : p
        );
        this.playersSubject.next(players);
    }

    addPlayer(player: Player): void {
        this.playersSubject.next([...this.playersSubject.value, player]);
    }
}
