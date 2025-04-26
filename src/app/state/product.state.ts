import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductState {
  private products: any[] = [];

  setProducts(products: any[]) {
    this.products = products;
  }

  getProducts() {
    return this.products;
  }

  hasProducts(): boolean {
    return this.products.length > 0;
  }
  nameAndUUID(): { name: string; uuid: any }[] {
    return this.products.map(product => ({
      name: product.name,
      uuid: product.uuid
    }));
  }
}
