import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';


@Component({
     selector: 'app-cart',
     templateUrl: './cart.component.html',
     styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
     carts: any[] = [];

     constructor(private cartService: CartService) { }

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
}
