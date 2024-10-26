import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from 'src/app/services/cart.service';


@Component({
    selector: 'app-cart',
    templateUrl: './cart.component.html',
    styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
    carts: any[] = [];

    @Input() onlyProductList: boolean = false;

    constructor(private cartService: CartService, private router: Router,) { }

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

/*
{
     "order_date": "2024-07-29",
     "customer_id": 1,
     "coupon_id" :  1,
     "note" : "nullable",
     "time" : "nullable 09:00 - 17:00",
     "shipping": {
         "city": 13,
         "address": "49  Street"
     },
     "items": [
         {
             "product_id": 93,
             "variant_id": 15,
             "qty": 1,
             "price": 500
         },
         {
             "product_id": 94,
             "variant_id": null,
             "qty":1,
             "price": 500
         }
     ]
 }

 {
     "status": "success",
     "message": "Order Success",
     "data": {
         "id": 101,
         "order_no": "ORD-20240930-92zKBq",
         "order_date": "2024-07-29",
         "total_sale_price": 1000,
         "total_discount": null,
         "total_kg": 2,
         "total_kg_price": 5000,
         "location_fees": 500,
         "coupon_reward": 300,
         "grand_total": 6200,
         "shipping": {
             "delivery_fee": "5500.00",
             "city": "အေင်",
             "address": "49  Street",
             "country": "mm"
         },
         "coupon_id": "8",
         "note": "nullable",
         "time": "nullable 09:00 - 17:00",
         "status": "pending",
         "items": [
             {
                 "id": 208,
                 "qty": 1,
                 "price": "500.0000",
                 "product": {
                     "name": "Mackbook Pro 2020",
                     "desc": "Mackbook Pro 2020",
                     "thumbnail": "https://api.okstore.infinitecraftglobaltrading.com/uploads/product_thumbnail/6676f3916fcb9.jpg",
                     "base_price": "1000.00",
                     "qty": null
                 },
                 "variant": {
                     "name": "Size",
                     "value": "15 \"",
                     "price_modifier": "20.00",
                     "stock_quantity": 30
                 }
             },
             {
                 "id": 209,
                 "qty": 1,
                 "price": "500.0000",
                 "product": {
                     "name": "t-shirt",
                     "desc": "t-shirt dec",
                     "thumbnail": "https://api.okstore.infinitecraftglobaltrading.com/uploads/product_thumbnail/6687fc3991b83.svg",
                     "base_price": "1000.00",
                     "qty": null
                 },
                 "variant": null
             }
         ],
         "system_date_time": "2024-09-30T18:29:25.000000Z"
     }
 }


customers_id:1
orders_id:101
payments_id:3
use_point:100
pay_amount:5200
*/