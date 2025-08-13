import { Component, inject, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  public auth = inject(AuthService); // ✅ Always inject AuthService
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  login() {
    // Only execute login in browser environment
    if (this.isBrowser) {
      this.auth.loginWithRedirect();
    }
  }

  logout() {
    // Only execute logout in browser environment
    if (this.isBrowser) {
      this.auth.logout({
        logoutParams: {
          returnTo: window.location.origin
        }
      });
    }
  }
}
