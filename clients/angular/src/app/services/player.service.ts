import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Player } from '../models/game.model';

@Injectable({
    providedIn: 'root'
})
export class PlayerService {
    constructor(private http: HttpClient) { }

    private playersSubject = new BehaviorSubject<Player[]>([
        { id: 'u1', name: 'Ricky Jones', email: 'ricky@example.com', wins: 15, losses: 5, location: { city: 'New York', lat: 40.7128, lng: -74.0060 } },
        { id: 'u2', name: 'John Doe', email: 'john@example.com', wins: 8, losses: 12, location: { city: 'Brooklyn', lat: 40.6782, lng: -73.9442 } },
        { id: 'u3', name: 'Jane Smith', email: 'jane@example.com', wins: 22, losses: 3, location: { city: 'Jersey City', lat: 40.7178, lng: -74.0431 } },
        { id: 'u4', name: 'Mike Miller', email: 'mike@example.com', wins: 10, losses: 10, location: { city: 'Philadelphia', lat: 39.9526, lng: -75.1652 } },
        { id: 'u5', name: 'Sarah Wilson', email: 'sarah@example.com', wins: 18, losses: 7, location: { city: 'Newark', lat: 40.7357, lng: -74.1724 } }
    ]);

    getPlayers(): Observable<Player[]> {
        return this.playersSubject.asObservable();
    }

    getNearbyPlayers(lat: number, lng: number): Observable<(Player & { distance: number })[]> {
        const playersWithDistance = this.playersSubject.value
            .filter(p => p.location)
            .map(p => {
                const distance = this.calculateDistance(lat, lng, p.location!.lat, p.location!.lng);
                return { ...p, distance };
            })
            .sort((a, b) => a.distance - b.distance);

        return of(playersWithDistance);
    }

    private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
        const R = 6371; // Radius of the earth in km
        const dLat = this.deg2rad(lat2 - lat1);
        const dLon = this.deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c; // Distance in km
        return Math.round(d * 10) / 10;
    }

    private deg2rad(deg: number): number {
        return deg * (Math.PI / 180);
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

    createPlayer(player: any): Observable<any> {
        return this.http.post('/api/player', player);
    }
}
