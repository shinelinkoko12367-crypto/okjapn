import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cart = new BehaviorSubject<any[]>(this.loadCartFromLocalStorage());
    cart$ = this.cart.asObservable();
    currentCart = this.cart.asObservable();

    constructor() {
        this.cart.next(this.loadCartFromLocalStorage());
    }

    private saveCartToLocalStorage(cart: any[]) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    private loadCartFromLocalStorage(): any[] {
        const cart = localStorage.getItem('cart');
        return cart ? JSON.parse(cart) : [];
    }

    addToCart(product: any) {
        const currentCartValue = this.cart.getValue();
        const existingItem = currentCartValue.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            currentCartValue.push({ product: product, quantity: 1 });
        }
        this.cart.next(currentCartValue);
        this.saveCartToLocalStorage(currentCartValue);

    }

    removeFromCart(product: any) {
        const currentCartValue = this.cart.getValue();
        const updatedCart = currentCartValue.filter(item => item.product.id !== product.id);
        this.cart.next(updatedCart);
        this.saveCartToLocalStorage(updatedCart);

    }

    updateCart(updatedCart: any[]) {
        this.cart.next(updatedCart);
        this.saveCartToLocalStorage(updatedCart);

    }

    clearCart() {
        this.cart.next([]);
        this.saveCartToLocalStorage([]);

    }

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

    calculateTotalKilo() {
        const currentCartValue = this.cart.getValue();
        let totalKilo = 0;
        currentCartValue.forEach(item => {
            const product = item.product;
            const quantity = item.quantity;
            let weightInKg = 0;
            if (product.unit.name.toLowerCase() === "gram" || product.unit.abbreviation === "g") {

                weightInKg = (product.unit.value * quantity) / 1000;
            } else if (product.unit.name.toLowerCase() === "kilogram" || product.unit.abbreviation === "kg") {
                weightInKg = product.unit.value * quantity;
            } else {
                console.log(`Unknown unit for product: ${product.name}`);
                return;
            }
            totalKilo += weightInKg;
        });
        return totalKilo;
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
