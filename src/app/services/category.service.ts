import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CommonRepo } from '../repositories/common.repo';

@Injectable({
    providedIn: 'root'
})
export class CategoryServices {

    constructor(private repo: CommonRepo) { }

    private categoriesSubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);
    private loadingSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);

    categories$: Observable<any[]> = this.categoriesSubject.asObservable();
    loading$: Observable<boolean> = this.loadingSubject.asObservable();


    public getCategories(): void {
        if (this.categoriesSubject.value.length > 0) {
            return;
        }
        this.loadingSubject.next(true);
        this.repo.getCategories().subscribe(
            (response: any) => {
                this.categoriesSubject.next(response.data); //store  in the BehaviorSubject
                this.loadingSubject.next(false);
            },
            (error) => {
                this.loadingSubject.next(false);
                console.error('Error fetching categories', error);
            }
        );
    }

    setCategories(categories: any[]): void {
        this.categoriesSubject.next(categories); // //store  in the BehaviorSubject
    }

}