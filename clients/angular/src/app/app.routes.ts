import { Routes } from '@angular/router';
import { RegisterPlayerComponent } from './players/register/register-player.component';

export const routes: Routes = [
    {
        path: 'players/register',
        component: RegisterPlayerComponent
    }
];
