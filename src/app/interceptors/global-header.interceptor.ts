import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpHeaders } from '@angular/common/http';

@Injectable()
export class GlobalHeaderInterceptor implements HttpInterceptor {

    
    intercept(request: HttpRequest<any>, next: HttpHandler) {
        const authToken = localStorage.getItem('token'); // Or use authService.getToken() if you have such a method

        const modifiedRequest = request.clone({
            setHeaders: {
                ...(authToken && { 'Authorization': `Bearer ${authToken}` }), // Only add if token exists
            },
        });
        return next.handle(modifiedRequest);
    }
}
