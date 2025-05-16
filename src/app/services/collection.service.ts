import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CollectionRepository } from '../repositories/collection.repository';

@Injectable({
    providedIn: 'root'
})
export class CollectionServices {

    constructor(private collectionRepository: CollectionRepository) { }

    public getAll(): Observable<any> {
        return this.collectionRepository.getAll();
    }

    public getByName(name: string): Observable<any> {
        return this.collectionRepository.getByName(name);
    }
    public getAllProduct(): Observable<any> {
        return this.collectionRepository.getAllProduct();
    }
    public getProductDetail(id:number): Observable<any> {
        return this.collectionRepository.getProductDetail(id);
    }
    public getProductComment(id:number): Observable<any> {
        return this.collectionRepository.getProductComment(id);
    }
    public postProductComment(product_id : number ,user_id : number, comment : string) :  Observable<any> {
        return this.collectionRepository.postProductComment(product_id,user_id,comment);
    }

}
