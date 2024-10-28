import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpHeaders } from '@angular/common/http';

@Injectable()
export class GlobalHeaderInterceptor implements HttpInterceptor {

    intercept(request: HttpRequest<any>, next: HttpHandler) {
        const modifiedRequest = request.clone({
            setHeaders: {

            },
        });
        return next.handle(modifiedRequest);
    }
}
