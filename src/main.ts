import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideAuth0 } from '@auth0/auth0-angular';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
