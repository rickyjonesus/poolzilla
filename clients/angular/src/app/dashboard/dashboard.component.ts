import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    auth = inject(AuthService);
    user$ = this.auth.user$;

    stats = [
        { label: 'Active Pools', value: '12' },
        { label: 'Total Players', value: '48' },
        { label: 'Recent Games', value: '5' }
    ];
}
