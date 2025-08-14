import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

declare global {
  interface Window {
    onTurnstileSuccess: (token: string) => void;
  }
}

@Component({
  selector: 'app-turnstile',
  templateUrl: './turnstile.component.html',
})
export class TurnstileComponent implements OnInit {
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    window.onTurnstileSuccess = (token: string) => {
      this.verifyTurnstileToken(token);
    };
  }

  verifyTurnstileToken(token: string) {
    this.http.post('https://api.okstore.infinitecraftglobaltrading.com/api/verify-turnstile', { turnstile_token: token }).subscribe({
      next: (res) => {
        console.log('Verification successful');
        // Save state (e.g., in localStorage or a service) and continue loading the app
      },
      error: () => {
        alert('Verification failed');
        // Optionally reload or disable the UI
      }
    });
  }
}
