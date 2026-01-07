import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PlayerService } from '../services/player.service';
import { Player } from '../models/game.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-player-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './player-list.html',
  styleUrl: './player-list.scss',
})
export class PlayerList implements OnInit {
  private playerService = inject(PlayerService);
  players$!: Observable<Player[]>;

  ngOnInit(): void {
    this.players$ = this.playerService.getPlayers();
  }

  getWinRate(player: Player): string {
    const total = player.wins + player.losses;
    if (total === 0) return '0%';
    return Math.round((player.wins / total) * 100) + '%';
  }
}
