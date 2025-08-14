// src/app/interceptors/turnstile.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse // Import HttpErrorResponse
} from '@angular/common/http';
import { Observable, from, throwError } from 'rxjs'; // Import throwError
import { TurnstileService } from '../services/turnstile.service';
import { switchMap, take, catchError } from 'rxjs/operators'; // Import catchError

@Injectable()
export class TurnstileInterceptor implements HttpInterceptor {

  constructor(private turnstileService: TurnstileService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Define which URLs should be protected
    const protectedApiUrls = [
      'http://localhost:8000/api/', // Your base API URL
      // Add other specific protected API endpoints here if needed
      // e.g., 'http://localhost:8000/api/register',
      // 'http://localhost:8000/api/login',
    ];

    // Check if the request URL starts with any of the protected API URLs
    const isProtectedRequest = protectedApiUrls.some(url => request.url.startsWith(url));

    if (isProtectedRequest) {
      return this.turnstileService.waitForToken().pipe(
        take(1), // Get the token once
        switchMap(token => {
          if (token) {
            // Token is available, proceed with attaching it to the request
            const clonedRequest = request.clone({
              setHeaders: {
                'X-Turnstile-Token': token
              }
            });
            return next.handle(clonedRequest);
          } else {
            // Token is null, meaning Turnstile failed or is not ready.
            // DO NOT PROCEED. Throw an error.
            console.error('Turnstile token not available. Preventing API call:', request.url);
            return throwError(() => new HttpErrorResponse({
              error: { message: 'CAPTCHA verification failed or not completed.' },
              status: 403, // Forbidden
              statusText: 'Forbidden',
              url: request.url
            }));
          }
        }),
        catchError((error: HttpErrorResponse) => {
          // This catchError will handle errors thrown by the switchMap above
          // or any other errors occurring before the request is sent.
          console.error('Error in TurnstileInterceptor:', error);
          // Re-throw the error so it can be handled by the component's subscriber
          return throwError(() => error);
        })
      );
    }

    // For unprotected requests, simply pass them through
    return next.handle(request);
  }
}