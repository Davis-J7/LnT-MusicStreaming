import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Playlist } from '../../models/music.models';
// NOTICE: Import path does not include .component
import { MusicService } from '../../services/music';

@Component({
  selector: 'app-playlist-manager',
  standalone: true,
  imports: [CommonModule, FormsModule, MatListModule, MatInputModule, MatButtonModule],
  template: `
    <div class="playlist-container">
      <h2>My Playlists</h2>

      <mat-form-field appearance="fill">
        <mat-label>New Playlist Name</mat-label>
        <input matInput [(ngModel)]="newPlaylistName">
      </mat-form-field>
      <button mat-raised-button color="primary" (click)="createPlaylist()">Create</button>

      <mat-list>
        <mat-list-item *ngFor="let playlist of playlists">
          <h3 matListItemTitle>{{ playlist.name }}</h3>
          <p matListItemLine>{{ playlist.songs.length }} songs</p>
        </mat-list-item>
      </mat-list>
    </div>
  `,
  styles: [`
    .playlist-container { padding: 20px; }
    mat-form-field { margin-right: 10px; }
  `]
})
export class PlaylistManagerComponent {
  musicService = inject(MusicService);
  playlists: Playlist[] = [];
  newPlaylistName = '';

  constructor() {
    this.musicService.getPlaylists().subscribe(data => this.playlists = data);
  }

  createPlaylist() {
    if (this.newPlaylistName) {
      console.log('Creating playlist:', this.newPlaylistName);
      this.newPlaylistName = '';
    }
  }
}
