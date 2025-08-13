import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular';
import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withFetch } from '@angular/common/http';
import { AuthHttpInterceptor } from '@auth0/auth0-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi(), withFetch()),

    provideAuth0({
      domain: 'dev-6umqqp5zzsdrf1jb.us.auth0.com',
      clientId: 'AqQIgNW6btsaQBbROBty35U9CNfRzdgz',
      authorizationParams: {
        redirect_uri: 'http://localhost:4200',
        audience: 'https://user-api',
        scope: 'openid profile email'
      },
      httpInterceptor: {
        allowedList: [
          {
            uri: 'http://localhost:8080/api/*',
            tokenOptions: {
              authorizationParams: {
                audience: 'https://user-api'
              }
            }
          }
        ]
      }
    }),
    
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthHttpInterceptor,
      multi: true
    }
  ]
};
