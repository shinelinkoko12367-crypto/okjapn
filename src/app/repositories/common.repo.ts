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

    getTags(): Observable<any[]> {
        return this.http.get<any[]>(API_URL + 'tags');
    }

    getProductByTargetAndName(target: string, name: string): Observable<any[]> {
        if (target == 'tag') {
            return this.http.get<any[]>(API_URL + 'products/tag/' + name);
        }
        if (target == 'collection') {
            return this.http.get<any[]>(API_URL + 'collections/' + name);
        }
        return this.http.get<any[]>(API_URL + 'products/category/' + name);
    }
}
