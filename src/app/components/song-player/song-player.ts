import { Component, effect, inject, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { FormsModule } from '@angular/forms';
import { MusicService } from '../../services/music';

@Component({
  selector: 'app-song-player',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule, MatSliderModule, FormsModule],
  template: `
    <mat-toolbar color="accent" class="player-bar" *ngIf="musicService.currentSong()">
      <div class="song-info">
        <span class="title">{{ musicService.currentSong()?.name }}</span>
        <span class="artist"> - {{ musicService.currentSong()?.genre }}</span>
      </div>

      <div class="controls">
        <button mat-icon-button (click)="togglePause()">
          <mat-icon>{{ isPaused ? 'play_arrow' : 'pause' }}</mat-icon>
        </button>

        <mat-slider min="0" [max]="duration" step="1" class="progress-slider">
          <input matSliderThumb [(ngModel)]="currentTime" (dragEnd)="seek($event)">
        </mat-slider>
      </div>

      <div class="volume">
        <mat-icon>volume_up</mat-icon>
        <mat-slider min="0" max="1" step="0.1">
          <input matSliderThumb [(ngModel)]="volume" (valueChange)="setVolume()">
        </mat-slider>
      </div>

      <audio #audioPlayer [src]="musicService.currentSong()?.url" (timeupdate)="updateProgress()" (loadedmetadata)="loadMetadata()"></audio>
    </mat-toolbar>
  `,
  styles: [`
    .player-bar {
      position: fixed; bottom: 0; left: 0; right: 0;
      display: flex; justify-content: space-between; align-items: center;
      padding: 0 16px; height: 80px; z-index: 1000;
    }
    .song-info { width: 20%; display: flex; flex-direction: column; line-height: 1.2; }
    .title { font-weight: bold; }
    .controls { flex: 1; display: flex; align-items: center; justify-content: center; gap: 10px; }
    .progress-slider { width: 60%; }
    .volume { width: 15%; display: flex; align-items: center; }
  `]
})
export class SongPlayerComponent {
  musicService = inject(MusicService);

  @ViewChild('audioPlayer') audioRef!: ElementRef<HTMLAudioElement>;

  isPaused = false;
  currentTime = 0;
  duration = 0;
  volume = 0.5;

  constructor() {
    // React whenever the song changes in the service
    effect(() => {
      const song = this.musicService.currentSong();
      if (song && this.audioRef) {
        // Allow a slight delay for the DOM to update the [src]
        setTimeout(() => {
          this.audioRef.nativeElement.play();
          this.isPaused = false;
        }, 100);
      }
    });
  }

  togglePause() {
    const audio = this.audioRef.nativeElement;
    if (audio.paused) {
      audio.play();
      this.isPaused = false;
    } else {
      audio.pause();
      this.isPaused = true;
    }
  }

  updateProgress() {
    this.currentTime = this.audioRef.nativeElement.currentTime;
  }

  loadMetadata() {
    this.duration = this.audioRef.nativeElement.duration;
  }

  seek(event: any) {
    this.audioRef.nativeElement.currentTime = this.currentTime;
  }

  setVolume() {
    this.audioRef.nativeElement.volume = this.volume;
  }
}
