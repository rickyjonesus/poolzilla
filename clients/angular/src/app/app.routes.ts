import { Routes } from '@angular/router';
import { RegisterPlayerComponent } from './players/register/register-player.component';
import { AppComponent } from './app.component';

export const routes: Routes = [
    {
        path: 'players',
        component: RegisterPlayerComponent
    },
    {
        path: '',
        component: AppComponent
    }
];
