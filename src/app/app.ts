import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SecureApi } from './secure-api/secure-api'; // Add this import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SecureApi], // Add SecureApi to imports array
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('auth0-angular-app');
}
