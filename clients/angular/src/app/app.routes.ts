import { AppComponent } from './app.component';
import { EditPlayerComponent } from './edit-player-component/edit-player-component';
import { PlayerListComponent } from './player-list/player-list';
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
        path: '',
        component: AppComponent
    }
];
