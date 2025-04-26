import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CollectionState {
  private collections: any[] = [];

  setCollections(collections: any[]) {
    this.collections = collections;
  }

  getCollections(): any[] {
    return this.collections;
  }

  hasCollections(): boolean {
    return this.collections.length > 0;
  }
}
