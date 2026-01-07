import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../services/player.service';
import { Player } from '../models/game.model';

@Component({
  selector: 'app-edit-player-component',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-player-component.html',
  styleUrl: './edit-player-component.scss',
})
export class EditPlayerComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private playerService = inject(PlayerService);

  player: Player | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const p = this.playerService.getPlayerById(id);
      if (p) {
        this.player = { ...p }; // Clone to avoid direct mutation
      }
    }
  }

  save(): void {
    if (this.player) {
      this.playerService.updatePlayer(this.player);
      this.router.navigate(['/player-list']);
    }
  }
}
