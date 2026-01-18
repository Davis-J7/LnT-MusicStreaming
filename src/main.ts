import { bootstrapApplication } from '@angular/platform-browser';
// Change 'App' to 'AppComponent' in the import below
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
