import { AppComponent } from './app.component';
import { EditPlayerComponent } from './edit-player-component/edit-player-component';
import { PlayerListComponent } from './player-list/player-list';
import { SignupComponent } from './signup/signup';
import { LandingComponent } from './landing/landing';
import type { Routes } from '@angular/router';
import { authGuardFn } from '@auth0/auth0-angular';

export const routes: Routes = [
    {
        path: 'player-list',
        component: PlayerListComponent,
        canActivate: [authGuardFn]
    },
    {
        path: 'edit-player-component',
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
    }
    ,
    {
        path: 'home',
        component: AppComponent,
        canActivate: [authGuardFn]
    }
];
