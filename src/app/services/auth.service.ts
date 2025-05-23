// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonRepo } from '../repositories/common.repo';
import { UserRepository } from '../repositories/user.repo';


@Injectable({
    providedIn: 'root'
})
export class AuthService {
    constructor(private userRepository: UserRepository, private common: CommonRepo) { }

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

    getUserDetails(): Observable<any> {
        return this.common.getUserDetails();
    }

    getUserFromLocalStorage(): any {
        const profile = localStorage.getItem('profile');
        return profile ? JSON.parse(profile) : null;
    }

    getProfile(): Observable<any> {
        return this.userRepository.getProfile();
    }

    updateProfile(data: any) {
        return this.userRepository.updateProfile(data);
    }

    updatePassword(data: any) {
        return this.userRepository.updatePassword(data);
    }

    searchIdentifier(identifier : string){
         return this.userRepository.searchIdentifier(identifier);
    }

    resetPassword(identifier : string){
         return this.userRepository.resetPassword(identifier);
    }
}
