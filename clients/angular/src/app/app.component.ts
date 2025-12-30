import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RegisterPlayerComponent } from "./players/register/register-player.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RegisterPlayerComponent],
  templateUrl: './app.html'
})
export class AppComponent {
  protected readonly title = signal('poolzilla');
}
