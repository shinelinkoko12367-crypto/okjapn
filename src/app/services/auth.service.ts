// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserRepository } from '../repositories/user.repo';


@Injectable({
    providedIn: 'root'
})
export class AuthService {
    constructor(private userRepository: UserRepository) { }

    login(identifier: string, password: string, device_token: string): Observable<any> {
        return this.userRepository.login(identifier, password, device_token);
    }


    register(input: Object): Observable<any> {
        return this.userRepository.register(input);
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('profile');
    }

    isLoggedIn(): boolean {
        return !!localStorage.getItem('token');
    }

    getUserDetails(userId: string): Observable<any> {
        return this.userRepository.getUserById(userId);
    }

    getUserFromLocalStorage(): any {
        const profile = localStorage.getItem('profile');
        return profile ? JSON.parse(profile) : null;
    }

    getProfile(): Observable<any> {
        return this.userRepository.getProfile();
    }
}
