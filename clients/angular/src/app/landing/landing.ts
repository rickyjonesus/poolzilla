import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LoginButtonComponent } from '../components/login-button.component';
import mixpanel from 'mixpanel-browser';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, FormsModule, LoginButtonComponent],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class LandingComponent {
  login() {
    mixpanel.track('Login Attempt', { method: 'Auth0' });
  }
}
