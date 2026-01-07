import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PlayerService } from '../services/player.service';

@Component({
    selector: 'app-invite-player',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './invite-player.component.html',
    styleUrl: './invite-player.component.scss'
})
export class InvitePlayerComponent {
    private playerService = inject(PlayerService);
    private router = inject(Router);

    invitation = {
        name: '',
        email: ''
    };

    isSubmitting = false;
    invitationSent = false;

    invite() {
        this.isSubmitting = true;

        // Simulate sending an invitation and adding as a pending player
        // In a real app, this would call an API
        setTimeout(() => {
            this.playerService.addPlayer({
                id: 'p' + Math.floor(Math.random() * 1000),
                name: this.invitation.name,
                email: this.invitation.email,
                wins: 0,
                losses: 0
            });

            this.isSubmitting = false;
            this.invitationSent = true;

            // Auto redirect back after a short delay
            setTimeout(() => {
                this.router.navigate(['/player-list']);
            }, 2000);
        }, 1500);
    }
}
