
import { inject } from '@angular/core';
import { Router, type Routes } from '@angular/router';
import { authGuardFn, AuthService } from '@auth0/auth0-angular';
import { map } from 'rxjs';
import { ProfileComponent } from './components/profile/profile.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EditPlayerComponent } from './edit-player-component/edit-player-component';
import { GameHistoryComponent } from './game-history/game-history.component';
import { InvitePlayerComponent } from './invite-player/invite-player.component';
import { LandingComponent } from './landing/landing';
import { PlayerList } from './player-list/player-list';
import { PlayerSearchComponent } from './player-search/player-search.component';
import { SignupComponent } from './signup/signup';

const onlyNotAuthenticatedGuard = () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    return auth.isAuthenticated$.pipe(
        map((isAuthenticated: boolean) => {
            if (isAuthenticated) {
                return router.createUrlTree(['/dashboard']);
            }
            return true;
        })
    );
};

export const routes: Routes = [
    {
        path: 'player-search',
        component: PlayerSearchComponent,
        canActivate: [authGuardFn]
    },
    {
        path: 'player-list',
        component: PlayerList,
        canActivate: [authGuardFn]
    },
    {
        path: 'edit-player-component/:id',
        component: EditPlayerComponent,
        canActivate: [authGuardFn]
    },
    {
        path: 'signup',
        component: SignupComponent,
        canActivate: [onlyNotAuthenticatedGuard]
    },
    {
        path: '',
        component: LandingComponent,
        canActivate: [onlyNotAuthenticatedGuard]
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [authGuardFn]
    },
    {
        path: 'profile',
        component: ProfileComponent,
        canActivate: [authGuardFn]
    },
    {
        path: 'games',
        component: GameHistoryComponent,
        canActivate: [authGuardFn]
    },
    {
        path: 'invite-player',
        component: InvitePlayerComponent,
        canActivate: [authGuardFn]
    }
];
