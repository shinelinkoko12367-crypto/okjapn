import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cart = new BehaviorSubject<any[]>([]);
    currentCart = this.cart.asObservable();

    constructor() { }

    addToCart(product: any) {
        console.log(product);
        const currentCartValue = this.cart.getValue();
        const existingItem = currentCartValue.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            currentCartValue.push({ product: product, quantity: 1 });
        }
        this.cart.next(currentCartValue);
    }

    removeFromCart(product: any) {
        const currentCartValue = this.cart.getValue();
        const updatedCart = currentCartValue.filter(item => item.product.id !== product.id);
        this.cart.next(updatedCart);
    }

    clearCart() {
        this.cart.next([]);
    }

    calculateTotal() {
        const currentCartValue = this.cart.getValue();
        return currentCartValue.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }
}
