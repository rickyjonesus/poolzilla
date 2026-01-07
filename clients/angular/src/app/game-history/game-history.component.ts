import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../services/game.service';
import { Game } from '../models/game.model';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-game-history',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-history.component.html',
    styleUrls: ['./game-history.component.scss']
})
export class GameHistoryComponent implements OnInit {
    private gameService = inject(GameService);
    games$!: Observable<Game[]>;

    ngOnInit(): void {
        this.games$ = this.gameService.getGames();
    }

    getWinnerName(game: Game): string {
        const winner = game.players.find(p => p.id === game.winnerId);
        return winner ? winner.name : 'Unknown';
    }

    getPlayerNames(game: Game): string {
        return game.players.map(p => p.name).join(', ');
    }
}
