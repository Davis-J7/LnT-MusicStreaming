// Enums for genre management
export enum Genre {
  Pop = 'Pop',
  Rock = 'Rock',
  Jazz = 'Jazz',
  HipHop = 'Hip-Hop',
  Classical = 'Classical'
}

// Base interface
export interface BaseEntity {
  id: number;
  name: string;
}

export interface Artist extends BaseEntity {
  bio: string;
  imageUrl: string;
}

export interface Album extends BaseEntity {
  artistId: number;
  releaseYear: number;
  coverUrl: string;
}

export interface Song extends BaseEntity {
  artistId: number;
  albumId: number;
  url: string; // Path to audio file
  duration: number; // In seconds
  genre: Genre;
  isFavorite?: boolean;
}

export interface Playlist extends BaseEntity {
  description?: string;
  songs: Song[]; // Composition: Playlist contains Songs
}
