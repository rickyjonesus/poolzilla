import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../services/player.service';
import { Player } from '../models/game.model';
import { Observable, map } from 'rxjs';

@Component({
    selector: 'app-player-search',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './player-search.component.html',
    styleUrls: ['./player-search.component.scss']
})
export class PlayerSearchComponent implements OnInit {
    private playerService = inject(PlayerService);

    // Mocking user's current location (New York City center)
    currentUserLocation = { lat: 40.7128, lng: -74.0060 };

    searchQuery: string = '';
    nearbyPlayers$: Observable<(Player & { distance: number })[]> | undefined;
    filteredPlayers$: Observable<(Player & { distance: number })[]> | undefined;

    ngOnInit(): void {
        this.nearbyPlayers$ = this.playerService.getNearbyPlayers(
            this.currentUserLocation.lat,
            this.currentUserLocation.lng
        );
        this.filteredPlayers$ = this.nearbyPlayers$;
    }

    onSearch(): void {
        if (!this.nearbyPlayers$) return;

        if (!this.searchQuery.trim()) {
            this.filteredPlayers$ = this.nearbyPlayers$;
            return;
        }

        const query = this.searchQuery.toLowerCase();
        this.filteredPlayers$ = this.nearbyPlayers$.pipe(
            map(players => players.filter(p =>
                p.name.toLowerCase().includes(query) ||
                (p.location?.city.toLowerCase().includes(query) ?? false)
            ))
        );
    }
}
