import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import mixpanel from 'mixpanel-browser';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class SignupComponent implements OnInit {
  model: any = { name: '', email: '', password: '' };
  ngOnInit(): void {
    mixpanel.track('Page Viewed', { page: 'signup' });
  }

  submit() {
    // TODO: wire to backend / auth service
    console.log('Signup submitted', this.model);
    mixpanel.track('Signup Submitted', {
      name: this.model.name,
      email: this.model.email
    });
    alert('Signup successful (mock)');
  }
}