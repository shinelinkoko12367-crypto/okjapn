import { API_URL } from '../config/url';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class CommonRepo {

    constructor(private http: HttpClient) { }

    getBanners(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'banners');
    }

    getCategories(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'categories');
    }
}
