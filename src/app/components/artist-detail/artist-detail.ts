import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MusicService } from '../../services/music';
import { Artist } from '../../models/music.models';

@Component({
  selector: 'app-artist-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterLink],
  template: `
    <div class="artist-container" *ngIf="artist">
      <div class="header" [style.backgroundImage]="'url(' + artist.imageUrl + ')'">
        <h1>{{ artist.name }}</h1>
      </div>

      <div class="content">
        <h2>Biography</h2>
        <p>{{ artist.bio }}</p>

        <button mat-raised-button color="primary" routerLink="/library">Back to Library</button>
      </div>
    </div>
  `,
  styles: [`
    .artist-container { padding: 20px; }
    .header { height: 200px; background-size: cover; color: white; display: flex; align-items: flex-end; padding: 20px; border-radius: 8px; margin-bottom: 20px;}
    .header h1 { font-size: 3rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.7); margin: 0; }
    .content { max-width: 800px; }
  `]
})
export class ArtistDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private musicService = inject(MusicService);

  artist: Artist | undefined;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // In a real app, this fetches from the service.
      // For now, we mock it or fetch if your API supports it.
      // this.musicService.getArtist(id).subscribe(data => this.artist = data);
    }
  }
}
