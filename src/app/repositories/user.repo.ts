// src/app/services/user.repo.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { API_URL } from '../config/url';


@Injectable({
    providedIn: 'root'
})
export class UserRepository {

    constructor(private http: HttpClient) { }

    login(identifier: string, password: string, device_token: string): Observable<any> {
        return this.http.post<any>(`${API_URL}user/auth/login`, { identifier, password, device_token }).pipe(
            tap(response => {
                if (response && response.data.token) {
                    localStorage.setItem('profile', JSON.stringify(response.data.customer));
                    localStorage.setItem('token', response.data.token);
                }
            }),
            catchError(error => {
                console.error('Login failed:', error);
                return throwError(error);
            })
        );
    }

    register(input: Object): Observable<any> {
        return this.http.post<any>(`${API_URL}user/auth/register`, input).pipe(
            tap(response => {
                if (response && response.data.token) {
                    localStorage.setItem('profile', JSON.stringify(response.data.customer));
                    localStorage.setItem('token', response.data.token);
                }
            }),
            catchError(error => {
                console.error('Login failed:', error);
                return throwError(error);
            })
        );
    }



    updateUser(userId: string, userData: any): Observable<any> {
        return this.http.put<any>(`${API_URL}${userId}`, userData).pipe(
            catchError(error => {
                console.error('Failed to update user:', error);
                return throwError(error);
            })
        );
    }

    getProfile(): Observable<any> {
        return this.http.get<any>(`${API_URL}user/profile`);
    }

    updateProfile(data: any) {
        return this.http.post<any>(`${API_URL}user/update`, data).pipe(
            tap(response => {
                if (response) {
                    localStorage.setItem('profile', JSON.stringify(response.data));
                }
            }),
            catchError(error => {
                console.error('Update failed:', error);
                return throwError(error);
            })
        );
    }

    updatePassword(data: any) {
        return this.http.post<any>(`${API_URL}user/update/password`, data);
    }

    searchIdentifier(identifier : string){
         return this.http.post<any>(`${API_URL}search-identifier`, {identifier});
    }

    resetPassword(identifier : string){
         return this.http.post<any>(`${API_URL}reset-password`, {identifier});
    }
}
