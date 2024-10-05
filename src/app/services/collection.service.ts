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

}
