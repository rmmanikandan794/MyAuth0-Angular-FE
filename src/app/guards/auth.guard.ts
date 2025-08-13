import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { map, take } from 'rxjs/operators';

export const authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isAuthenticated$.pipe(
    take(1), // Take only the first emission to avoid multiple checks
    map(isAuthenticated => {
      if (isAuthenticated) {
        return true; // Allow navigation
      } else {
        // Redirect to login page if not authenticated
        router.navigate(['']);
        return false; // Block navigation
      }
    })
  );
};
