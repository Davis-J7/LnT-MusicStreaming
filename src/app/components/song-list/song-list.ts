import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
// NOTICE: Import path does not include .component
import { MusicService } from '../../services/music';
import { Song } from '../../models/music.models';

@Component({
  selector: 'app-song-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="song-container">
      <mat-card *ngFor="let song of songs" class="song-card">
        <mat-card-header>
          <mat-card-title>{{ song.name }}</mat-card-title>
          <mat-card-subtitle>{{ song.genre }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-actions>
          <button mat-icon-button (click)="playSong(song)">
            <mat-icon>play_arrow</mat-icon>
          </button>
          <button mat-icon-button>
            <mat-icon>favorite_border</mat-icon>
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .song-container { display: flex; flex-wrap: wrap; gap: 16px; padding: 16px; }
    .song-card { width: 300px; }
  `]
})
export class SongListComponent implements OnInit {
  private musicService = inject(MusicService);
  songs: Song[] = [];

  ngOnInit() {
    this.musicService.getSongs().subscribe(data => {
      this.songs = data;
    });
  }

  playSong(song: Song) {
    console.log('Playing:', song.name);
  }
}
