import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '@auth0/auth0-angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-secure-api',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './secure-api.html',
  styleUrls: ['./secure-api.css'], // ✅ Use `styleUrls` not `styleUrl`
})
export class SecureApi {
  private http = inject(HttpClient);
  public auth = inject(AuthService);
  public message = '';

  callApi() {
    debugger;
    this.http.get('http://localhost:8080/api/protected/hello', { responseType: 'text' })
      .subscribe({
        next: res => this.message = res,
        error: err => this.message = '❌ ' + err.status + ' - ' + err.statusText
      });
  }

  login() {
    this.auth.loginWithRedirect();
  }

  logout() {
    this.auth.logout({ logoutParams: { returnTo: window.location.origin } });
  }
}
