import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CommonRepo } from '../repositories/common.repo';

@Injectable({
    providedIn: 'root'
})
export class TagServices {

    constructor(private repo: CommonRepo) { }

    private tagSubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);
    private loadingSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);

    tags$: Observable<any[]> = this.tagSubject.asObservable();
    loading$: Observable<boolean> = this.loadingSubject.asObservable();


    public getTags(): void {
        if (this.tagSubject.value.length > 0) {
            return;
        }
        this.loadingSubject.next(true);
        this.repo.getTags().subscribe(
            (response: any) => {
                this.tagSubject.next(response);
                this.loadingSubject.next(false);
            },
            (error) => {
                this.loadingSubject.next(false);
                console.error('Error fetching tags', error);
            }
        );
    }

    setCategories(tags: any[]): void {
        this.tagSubject.next(tags);
    }

}