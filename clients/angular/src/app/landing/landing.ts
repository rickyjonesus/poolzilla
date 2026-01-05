import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import mixpanel from 'mixpanel-browser';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, FormsModule],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class LandingComponent {
  credentials = { email: '', password: '' };

  login() {
    // Placeholder: replace with real auth call
    console.log('Login attempt', this.credentials);
    mixpanel.track('Login Attempt', { method: 'email' });
    // Mock success
    mixpanel.track('Login Success', { email: this.credentials.email });
    alert('Logged in (mock)');
  }
}
