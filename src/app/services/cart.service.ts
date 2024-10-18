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

    updateCart(updatedCart: any[]) {
        this.cart.next(updatedCart);
    }


    clearCart() {
        this.cart.next([]);
    }

    // calculateTotal() {
    //     const currentCartValue = this.cart.getValue();
    //     return currentCartValue.reduce((total, item) => total + item.product.base_price * item.quantity, 0);
    // }
    calculateTotal() {
        const currentCartValue = this.cart.getValue();

        return currentCartValue.reduce((total, item) => {
            const basePrice = item.product.base_price;
            const discountType = item.product.discount?.discount_type || null;
            const discountValue = item.product.discount?.discount_value || 0;

            const finalPrice = this.getFinalPrice(basePrice, discountType, discountValue);
            return total + (parseFloat(finalPrice) * item.quantity);
        }, 0).toFixed(2);
    }
    getFinalPrice(basePrice: any, discountType: string, discountValue: any): string {

        const price = parseFloat(basePrice);

        if (isNaN(price)) {
            return '0.00';
        }

        let finalPrice = price;

        const discount = parseFloat(discountValue);

        if (discountType === 'percentage' && !isNaN(discount)) {
            const discountAmount = (price * discount) / 100;
            finalPrice = price - discountAmount;
        } else if (discountType == "fixed" && !isNaN(discount)) {
            finalPrice = price - discount;
        }
        return finalPrice.toFixed(2);
    }

}
