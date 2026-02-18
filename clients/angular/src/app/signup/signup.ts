import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PlayerService } from '../services/player.service';
import mixpanel from 'mixpanel-browser';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class SignupComponent implements OnInit {
  model: any = { firstName: '', lastName: '', email: '' };

  constructor(
    private playerService: PlayerService,
    private router: Router
  ) { }
  ngOnInit(): void {
    mixpanel.track('Page Viewed', { page: 'signup' });
  }

  submit() {
    const playerToCreate = {
      ...this.model,
      location: {
        city: 'New York',
        lat: 40.7128,
        lng: -74.0060
      }
    };

    this.playerService.createPlayer(playerToCreate).subscribe({
      next: (response) => {
        console.log('Player created', response);
        mixpanel.track('Signup Submitted', {
          firstName: this.model.firstName,
          lastName: this.model.lastName,
          email: this.model.email
        });
        this.router.navigate(['/dashboard']); // Assuming dashboard exists/is the goal
      },
      error: (err) => {
        console.error('Error creating player', err);
        alert('Failed to create account');
      }
    });
  }
}