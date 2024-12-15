import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CommonRepo } from '../repositories/common.repo';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class FavoriteServices {

    constructor(private repo: CommonRepo, private authService: AuthService) { }

    private favoriteSubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);
    private loadingSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);

    favoriteIDs$: Observable<any[]> = this.favoriteSubject.asObservable();
    loading$: Observable<boolean> = this.loadingSubject.asObservable();


    public getFavoriteIDs(): void {
        if (this.favoriteSubject.value.length > 0) {
            return;
        }
        this.loadingSubject.next(true);
        const user = this.authService.getUserFromLocalStorage();
        this.repo.getFavoriteIDs(user.id).subscribe(
            (response: any) => {
                console.log(response)
                this.favoriteSubject.next(response.data);
                this.loadingSubject.next(false);
            },
            (error) => {
                this.loadingSubject.next(false);
                console.error('Error fetching tags', error);
            }
        );
    }

    setCategories(favorite: any[]): void {
        this.favoriteSubject.next(favorite);
    }

    public toggleFavorite(product_id: number): Observable<any> {
        const user = this.authService.getUserFromLocalStorage();
        const data = {
            customer_id: user.id,
            product_id: product_id
        }
        return this.repo.toggleFavorite(data);
    }


    getFavorite(c_id: number): Observable<any> {
        return this.repo.getFavorite(c_id);
    }

}