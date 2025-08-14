// src/app/services/turnstile.service.ts (No major changes needed, just review)
import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { filter, take } from 'rxjs/operators';

declare const turnstile: any;

@Injectable({
  providedIn: 'root'
})
export class TurnstileService {
  private turnstileResolvedSubject = new BehaviorSubject<string | null>(null);
  public turnstileToken$: Observable<string | null> = this.turnstileResolvedSubject.asObservable();

  private siteKey: string = '0x4AAAAAABf_MZCxbI_D8R6E'; // **IMPORTANT: Replace with your actual site key**
  private widgetId: string | undefined;

  constructor(private ngZone: NgZone) {
    this.loadTurnstileScript();
  }

  private loadTurnstileScript() {
    if (document.getElementById('cloudflare-turnstile-script')) {
      this.renderTurnstile();
      return;
    }

    const script = document.createElement('script');
    script.id = 'cloudflare-turnstile-script';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    (window as any).onloadTurnstileCallback = () => {
      this.ngZone.run(() => {
        this.renderTurnstile();
      });
    };
  }

  private renderTurnstile() {
    if (typeof turnstile === 'undefined') {
      setTimeout(() => this.renderTurnstile(), 100);
      return;
    }

    const containerId = 'turnstile-container';
    let container = document.getElementById(containerId);
    if (!container) {
      container = document.createElement('div');
      container.id = containerId;
      container.style.display = 'none';
      container.style.position = 'absolute';
      container.style.opacity = '0';
      document.body.appendChild(container);
    }

    this.widgetId = turnstile.render(`#${containerId}`, {
      sitekey: this.siteKey,
      callback: (token: string) => {
        this.ngZone.run(() => {
          this.turnstileResolvedSubject.next(token);
          console.log('Turnstile token resolved:', token);
        });
      },
      'error-callback': (code: string) => {
        this.ngZone.run(() => {
          console.error('Turnstile error:', code);
          this.turnstileResolvedSubject.next(null); // Explicitly set to null on error
        });
      },
      'expired-callback': () => {
        this.ngZone.run(() => {
          console.warn('Turnstile token expired. Resetting...');
          this.turnstileResolvedSubject.next(null); // Explicitly set to null on expiry
          this.resetTurnstile();
        });
      }
    });
  }

  getCurrentToken(): string | null {
    return this.turnstileResolvedSubject.getValue();
  }

  waitForToken(): Observable<string> {
    // This pipe ensures that if a token is not available (e.g., null),
    // it will not emit and thus prevent the HTTP request from proceeding.
    return this.turnstileToken$.pipe(
      filter((token): token is string => token !== null),
      take(1)
    );
  }

  resetTurnstile() {
    if (this.widgetId) {
      turnstile.reset(this.widgetId);
      this.turnstileResolvedSubject.next(null);
    }
  }
}