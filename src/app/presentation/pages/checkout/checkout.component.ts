import { Component } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {


  carts: any[] = [];

  constructor(private cartService: CartService,) { }

  ngOnInit() {
      this.cartService.currentCart.subscribe(cart => {
          this.carts = cart;
      });
  }

  removeFromCart(product: any) {
      this.cartService.removeFromCart(product);
  }

  calculateTotal() {
      return this.cartService.calculateTotal();
  }

  calculateTotalKilo() {
      return this.cartService.calculateTotalKilo();
  }

  increaseQty(item: any) {
      if (item.product.cswofs == 1) {
          item.quantity = (item.quantity || 1) + 1;
          this.cartService.updateCart(this.carts);
      } else if (item.product.cswofs == 0 && item.product.qty > item.quantity) {
          item.quantity = (item.quantity || 1) + 1;
          this.cartService.updateCart(this.carts);
      } else {
          alert("Out of stock")
      }
  }

  decreaseQty(item: any) {
      if (item.quantity > 1) {
          item.quantity -= 1;
          this.cartService.updateCart(this.carts);
      }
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
