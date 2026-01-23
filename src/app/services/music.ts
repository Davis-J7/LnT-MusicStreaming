import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Song, Playlist, Artist } from '../models/music.models';

@Injectable({
  providedIn: 'root'
})
export class MusicService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';

  // State for the currently playing song
  // We use a Signal to reactively update the UI
  currentSong = signal<Song | null>(null);

  getSongs(): Observable<Song[]> {
    return this.http.get<Song[]>(`${this.apiUrl}/songs`);
  }

  getPlaylists(): Observable<Playlist[]> {
    return this.http.get<Playlist[]>(`${this.apiUrl}/playlists`);
  }

  getArtist(id: string): Observable<Artist> {
    return this.http.get<Artist>(`${this.apiUrl}/artists/${id}`);
  }

  // Call this method from any component to start playing music
  play(song: Song) {
    this.currentSong.set(song);
  }
}
