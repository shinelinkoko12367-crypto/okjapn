import { Injectable } from '@angular/core';
import {
    HttpInterceptor,
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpResponse,
    HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

import {
    FailBGColor,
    PageNotFoundIcon,
    ServerErrorIcon,
    SuccessBGColor,
    SuccessIcon,
    UnauthorizedErrorIcon,
    ValidationErrorIcon
} from '../config/app-config';
import { MessageService } from '../services/message.service';
import { AuthService } from '../services/auth.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

    constructor(private messageService: MessageService,private authService : AuthService) { }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(
            tap((event: HttpEvent<any>) => {
                if (event instanceof HttpResponse) {
                    if (event.status === 200) {
                        // this.messageService.setMessage('Request was successful', SuccessBGColor, SuccessIcon);
                    } else if (event.status === 201) {
                        if (event.body && event.body.message) {
                            const message = event.body.message;
                            this.messageService.setMessage(message, SuccessBGColor, SuccessIcon);
                        } else {
                            const message = 'Resource created successfully';
                            this.messageService.setMessage(message, SuccessBGColor, SuccessIcon);
                        }
                    } else if (event.status === 202) {
                        if (event.body && event.body.message) {
                            const message = event.body.message;
                            this.messageService.setMessage(message, SuccessBGColor, SuccessIcon);
                        } else {
                            const message = 'Resource Deleted successfully';
                            this.messageService.setMessage(message, SuccessBGColor, SuccessIcon);
                        }
                    }
                }
            }),
            catchError((error: HttpErrorResponse) => {
                if (error.status === 404) {
                    this.messageService.setMessage('URL Not Found', FailBGColor, PageNotFoundIcon);
                }
                if (error.status === 422) {
                    console.error('Validation error occurred:', error.error);
                    const errorMessage = error.error.message; // The given data was invalid.
                    const validationErrors = error.error.errors;

                    let detailedErrorMessage = '\n';

                    const firstKey = Object.keys(validationErrors)[0];
                    if (firstKey) {
                        const fieldErrors = validationErrors[firstKey].join(', ');
                        detailedErrorMessage += `${fieldErrors}`;
                        // detailedErrorMessage += `${firstKey}: ${fieldErrors}\n`;
                    }
                    this.messageService.setMessage(detailedErrorMessage.trim(), FailBGColor, ValidationErrorIcon);
                }
                if (error.status === 401) {
                    this.messageService.setMessage(error.error.message, FailBGColor, UnauthorizedErrorIcon);
                    this.authService.logout();
                }
                if (error.status === 500) {
                    this.messageService.setMessage(error.error.message, FailBGColor, ServerErrorIcon);
                }
                return throwError(error);
            })
        );
    }
}
