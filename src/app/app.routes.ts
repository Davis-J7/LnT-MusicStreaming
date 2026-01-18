import { Routes } from '@angular/router';
// NOTICE: Imports point to 'song-list' and 'playlist-manager', NOT 'song-list.component'
import { SongListComponent } from './components/song-list/song-list';
import { PlaylistManagerComponent } from './components/playlist-manager/playlist-manager';

export const routes: Routes = [
  { path: '', redirectTo: '/library', pathMatch: 'full' },
  { path: 'library', component: SongListComponent },
  { path: 'playlists', component: PlaylistManagerComponent }
];
