import { AppComponent } from './app.component';
import { EditPlayerComponent } from './edit-player-component/edit-player-component';
import { PlayerListComponent } from './player-list/player-list';
import { SignupComponent } from './signup/signup';
import { LandingComponent } from './landing/landing';
import type { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'player-list',
        component: PlayerListComponent
    },
    {
        path: 'edit-player-component',
        component: EditPlayerComponent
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
        component: AppComponent
    }
];
