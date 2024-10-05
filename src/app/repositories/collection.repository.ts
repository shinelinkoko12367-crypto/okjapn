import { API_URL } from '../config/url';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class CollectionRepository {
    private url = `${API_URL}collections`;
    constructor(private http: HttpClient) { }

    getAll(): Observable<any[]> {
        return this.http.get<any[]>(this.url);
    }
    getByName(name: any): Observable<any[]> {
        return this.http.get<any[]>(this.url + `/get/by-name?name=${name}`);
    }
}
