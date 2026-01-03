import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html'
})
export class AppComponent {
  protected readonly title = signal('poolzilla');
}