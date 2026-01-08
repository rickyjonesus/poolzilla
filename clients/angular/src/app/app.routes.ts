import { AppComponent } from './app.component';
import { EditPlayerComponent } from './edit-player-component/edit-player-component';
import { PlayerList } from './player-list/player-list';
import { SignupComponent } from './signup/signup';
import { LandingComponent } from './landing/landing';
import { DashboardComponent } from './dashboard/dashboard.component';
import type { Routes } from '@angular/router';
import { authGuardFn } from '@auth0/auth0-angular';
import { ProfileComponent } from './components/profile/profile.component';
import { GameHistoryComponent } from './game-history/game-history.component';
import { InvitePlayerComponent } from './invite-player/invite-player.component';
import { PlayerSearchComponent } from './player-search/player-search.component';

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
        component: SignupComponent
    },
    {
        path: '',
        component: LandingComponent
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
