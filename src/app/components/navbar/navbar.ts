import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button class="mobile-menu" (click)="toggleMenu()">
        <mat-icon>menu</mat-icon>
      </button>

      <span>Music Stream</span>
      <span class="spacer"></span>

      <div class="nav-links">
        <button mat-button routerLink="/library" routerLinkActive="active-link">Library</button>
        <button mat-button routerLink="/playlists" routerLinkActive="active-link">Playlists</button>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .spacer { flex: 1 1 auto; }
    .active-link { background: rgba(255,255,255,0.1); }
    .mobile-menu { display: none; }

    /* Simple responsive adjustment */
    @media (max-width: 600px) {
      .nav-links { display: none; } /* Hide links on mobile for now */
      .mobile-menu { display: block; }
    }
  `]
})
export class NavbarComponent {
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    console.log('Menu toggled:', this.isMenuOpen);
    // In the future, you can bind this to a MatSidenav
  }
}
