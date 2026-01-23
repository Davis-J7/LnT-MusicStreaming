import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { SongPlayerComponent } from './components/song-player/song-player';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SongPlayerComponent],
  template: `
    <app-navbar></app-navbar>

    <div class="content">
      <router-outlet></router-outlet>
    </div>

    <app-song-player></app-song-player>
  `,
  styles: [`
    .content { padding: 20px; padding-bottom: 100px; /* Space for player */ }
  `]
})
export class AppComponent {
  title = 'music-stream-app';
}
