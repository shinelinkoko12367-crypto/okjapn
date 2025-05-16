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
    getAllProduct(): Observable<any[]> {
        return this.http.get<any[]>(`${API_URL}products`);
    }
    getProductDetail(id: number): Observable<any[]> {
        return this.http.get<any[]>(`${API_URL}products/${id}`);
    }
    getProductComment(id: number): Observable<any[]> {
        return this.http.get<any[]>(`${API_URL}comments/get-by-product-id/${id}`);
    }
    postProductComment(pid: number, userid: number, comment: string) {
        return this.http.post<any[]>(`${API_URL}comments`,{user_id: userid ,product_id : pid,comment});
    }
}
