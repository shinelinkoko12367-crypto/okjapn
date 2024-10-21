import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CollectionRepository } from '../repositories/collection.repository';
import { CommonRepo } from '../repositories/common.repo';

@Injectable({
    providedIn: 'root'
})
export class CommonServices {

    constructor(private repo: CommonRepo) { }

    public getBanners(): Observable<any> {
        return this.repo.getBanners();
    }

    public getCategories(): Observable<any> {
        return this.repo.getCategories();
    }

    public getTags(): Observable<any> {
        return this.repo.getTags();
    }

    getProductByTargetAndName(target: string, name: string): Observable<any> {
        return this.repo.getProductByTargetAndName(target, name);
    }

}